import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import type { HealthData } from '@repo/schemas/health';
import type { APIResponse } from '@repo/schemas/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/api/v1/health (GET)', () => {
    return request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200)
      .expect((response) => {
        const body = response.body as APIResponse<HealthData>;

        expect(body.success).toBe(true);
        expect(body.message).toBe('SUCCESS');
        expect(body.timestamp).toEqual(expect.any(String));
        expect(body.data.status).toMatch(/^(ok|degraded)$/);
      });
  });
});
