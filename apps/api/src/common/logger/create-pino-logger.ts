import pino, { type Logger as PinoLogger } from 'pino';
import { DEFAULT_SERVICE_NAME } from './logger.constants';
import {
  getEnvironmentLabel,
  resolveLogLevel,
  shouldUsePrettyLogs,
} from './logger.utils';

function buildPinoLogger(): PinoLogger {
  const env = getEnvironmentLabel();

  return pino({
    level: resolveLogLevel(),
    base: {
      env,
      service: process.env.SERVICE_NAME ?? DEFAULT_SERVICE_NAME,
    },
    timestamp: pino.stdTimeFunctions.isoTime,
    redact: {
      paths: [
        'password',
        'token',
        'authorization',
        'cookie',
        'DATABASE_URL',
        'req.headers.authorization',
        'req.headers.cookie',
      ],
      remove: true,
    },
    ...(shouldUsePrettyLogs()
      ? {
          transport: {
            target: 'pino-pretty',
            options: {
              colorize: true,
              singleLine: true,
              translateTime: 'SYS:HH:MM:ss',
              ignore: 'pid,hostname,service',
              messageFormat: `[{env}] {context} {msg}`,
            },
          },
        }
      : {}),
  });
}

let rootLogger: PinoLogger | undefined;

export function createPinoLogger(): PinoLogger {
  if (!rootLogger) {
    rootLogger = buildPinoLogger();
  }

  return rootLogger;
}
