import type { Logger as PinoLogger } from 'pino';
import { createPinoLogger } from './create-pino-logger';
import { writeLog } from './logger.utils';

export { AppLoggerService } from './app-logger.service';
export { LoggerModule } from './logger.module';
export { PINO_LOGGER } from './logger.constants';

const rootLogger = createPinoLogger();

function createContextLogger(context: string) {
  const logger = rootLogger.child({ context });

  return {
    log: (message: unknown, ...optionalParams: unknown[]) =>
      writeLog(logger, 'info', message, optionalParams),
    warn: (message: unknown, ...optionalParams: unknown[]) =>
      writeLog(logger, 'warn', message, optionalParams),
    error: (message: unknown, ...optionalParams: unknown[]) =>
      writeLog(logger, 'error', message, optionalParams),
    debug: (message: unknown, ...optionalParams: unknown[]) =>
      writeLog(logger, 'debug', message, optionalParams),
    verbose: (message: unknown, ...optionalParams: unknown[]) =>
      writeLog(logger, 'trace', message, optionalParams),
    fatal: (message: unknown, ...optionalParams: unknown[]) =>
      writeLog(logger, 'fatal', message, optionalParams),
    child: (childContext: string) =>
      createContextLogger(`${context}:${childContext}`),
  };
}

export const appLogger = {
  log: (message: unknown, ...optionalParams: unknown[]) =>
    writeLog(rootLogger, 'info', message, optionalParams),
  warn: (message: unknown, ...optionalParams: unknown[]) =>
    writeLog(rootLogger, 'warn', message, optionalParams),
  error: (message: unknown, ...optionalParams: unknown[]) =>
    writeLog(rootLogger, 'error', message, optionalParams),
  debug: (message: unknown, ...optionalParams: unknown[]) =>
    writeLog(rootLogger, 'debug', message, optionalParams),
  verbose: (message: unknown, ...optionalParams: unknown[]) =>
    writeLog(rootLogger, 'trace', message, optionalParams),
  fatal: (message: unknown, ...optionalParams: unknown[]) =>
    writeLog(rootLogger, 'fatal', message, optionalParams),
  child: (context: string) => createContextLogger(context),
};

export function getRootLogger(): PinoLogger {
  return rootLogger;
}
