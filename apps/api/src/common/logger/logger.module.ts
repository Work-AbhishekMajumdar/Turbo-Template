import { Global, Module } from '@nestjs/common';
import { AppLoggerService } from './app-logger.service';
import { createPinoLogger } from './create-pino-logger';
import { PINO_LOGGER } from './logger.constants';

@Global()
@Module({
  providers: [
    {
      provide: PINO_LOGGER,
      useFactory: () => createPinoLogger(),
    },
    AppLoggerService,
  ],
  exports: [AppLoggerService, PINO_LOGGER],
})
export class LoggerModule {}
