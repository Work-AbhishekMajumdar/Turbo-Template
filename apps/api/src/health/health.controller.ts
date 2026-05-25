import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { healthDataSchema, type HealthResponse } from '@repo/schemas/health';
import { validateResponse } from '@repo/schemas/common';
import { API_PATHS } from '../constants/api.constant';
import { HealthService } from './health.service';

@Controller(API_PATHS.HEALTH.ROOT)
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  async getHealth(): Promise<HealthResponse> {
    const data = await this.healthService.getHealth();

    return validateResponse(healthDataSchema, data);
  }
}
