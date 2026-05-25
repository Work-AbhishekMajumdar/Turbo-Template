import { Injectable } from '@nestjs/common';
import { createHash, randomInt } from 'node:crypto';
import { AppLoggerService } from '../../common/logger';
import { AUTH_OTP } from '../../constants/auth.constants';

type GeneratedOtp = {
  code: string;
  hash: string;
  expiresAt: Date;
};

@Injectable()
export class OtpService {
  constructor(private readonly logger: AppLoggerService) {
    this.logger.setContext(OtpService.name);
  }

  generate(): GeneratedOtp {
    const code = randomInt(AUTH_OTP.MIN, AUTH_OTP.MAX).toString();
    const expiresAt = new Date(
      Date.now() + AUTH_OTP.EXPIRES_IN_MINUTES * 60 * 1000,
    );

    return {
      code,
      hash: this.hash(code),
      expiresAt,
    };
  }

  logSignUpOtp(phoneNumber: string, code: string): void {
    this.logger.log({
      msg: 'Sign-up OTP generated',
      phoneNumber,
      otp: code,
    });
  }

  private hash(code: string): string {
    return createHash('sha256').update(code).digest('hex');
  }
}
