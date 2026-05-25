import type { Logger as PinoLogger } from 'pino';

type LogLevel = 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace';

type LogPayload = {
  msg: string;
  meta: Record<string, unknown>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function mergeMeta(
  target: Record<string, unknown>,
  source: Record<string, unknown>,
): Record<string, unknown> {
  return { ...target, ...source };
}

function stringifyLogParam(param: unknown): string {
  if (typeof param === 'string') {
    return param;
  }

  if (
    typeof param === 'number' ||
    typeof param === 'boolean' ||
    typeof param === 'bigint' ||
    typeof param === 'symbol'
  ) {
    return param.toString();
  }

  try {
    return JSON.stringify(param) ?? String(param);
  } catch {
    return String(param);
  }
}

export function isProductionEnvironment(): boolean {
  return process.env.NODE_ENV === 'production';
}

export function getEnvironmentLabel(): 'dev' | 'prod' {
  return isProductionEnvironment() ? 'prod' : 'dev';
}

export function resolveLogLevel(): string {
  return (
    process.env.LOG_LEVEL ?? (isProductionEnvironment() ? 'info' : 'debug')
  );
}

export function shouldUsePrettyLogs(): boolean {
  return (
    !isProductionEnvironment() &&
    process.stdout.isTTY === true &&
    process.env.NO_COLOR === undefined
  );
}

export function normalizeLogInput(
  message: unknown,
  optionalParams: unknown[],
): LogPayload {
  const meta: Record<string, unknown> = {};

  if (message instanceof Error) {
    return {
      msg: message.message,
      meta: mergeMeta(meta, { err: message }),
    };
  }

  if (isRecord(message)) {
    const { msg, message: altMessage, ...rest } = message;
    const resolvedMessage =
      typeof msg === 'string'
        ? msg
        : typeof altMessage === 'string'
          ? altMessage
          : JSON.stringify(message);

    return {
      msg: resolvedMessage,
      meta: mergeMeta(meta, rest),
    };
  }

  let resolvedMessage = String(message);

  for (const param of optionalParams) {
    if (param instanceof Error) {
      meta.err = param;
      continue;
    }

    if (isRecord(param)) {
      Object.assign(meta, param);
      continue;
    }

    if (param !== undefined) {
      resolvedMessage = `${resolvedMessage} ${stringifyLogParam(param)}`;
    }
  }

  return { msg: resolvedMessage, meta };
}

export function writeLog(
  logger: PinoLogger,
  level: LogLevel,
  message: unknown,
  optionalParams: unknown[] = [],
  context?: string,
): void {
  const { msg, meta } = normalizeLogInput(message, optionalParams);
  const payload = context ? { ...meta, context } : meta;

  if (Object.keys(payload).length > 0) {
    logger[level](payload, msg);
    return;
  }

  logger[level](msg);
}
