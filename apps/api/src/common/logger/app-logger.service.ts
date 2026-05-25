import { Inject, Injectable, LoggerService, Scope } from '@nestjs/common';
import type { Logger as PinoLogger } from 'pino';
import { PINO_LOGGER } from './logger.constants';
import { writeLog } from './logger.utils';

@Injectable({ scope: Scope.TRANSIENT })
export class AppLoggerService implements LoggerService {
  private context = 'Application';

  constructor(@Inject(PINO_LOGGER) private readonly logger: PinoLogger) {}

  setContext(context: string): void {
    this.context = context;
  }

  log(message: unknown, context?: string): void {
    writeLog(this.logger, 'info', message, [], context ?? this.context);
  }

  error(message: unknown, trace?: string, context?: string): void {
    const resolvedContext = context ?? this.context;

    if (message instanceof Error) {
      writeLog(
        this.logger,
        'error',
        message,
        trace ? [{ trace }] : [],
        resolvedContext,
      );
      return;
    }

    writeLog(
      this.logger,
      'error',
      message,
      trace ? [{ trace }] : [],
      resolvedContext,
    );
  }

  warn(message: unknown, context?: string): void {
    writeLog(this.logger, 'warn', message, [], context ?? this.context);
  }

  debug(message: unknown, context?: string): void {
    writeLog(this.logger, 'debug', message, [], context ?? this.context);
  }

  verbose(message: unknown, context?: string): void {
    writeLog(this.logger, 'trace', message, [], context ?? this.context);
  }

  fatal(message: unknown, context?: string): void {
    writeLog(this.logger, 'fatal', message, [], context ?? this.context);
  }
}
