import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { AUTH_TOKEN, AUTH_TOKEN_ENV } from '../../constants/auth.constants';

type AuthTokenType = 'access' | 'refresh';

type AuthTokenUser = {
  id: string;
  phoneNumber: string | null;
  role: string;
};

type TokenPair = {
  accessToken: string;
  refreshToken: string;
};

export type AuthenticatedUser = {
  id: string;
  phoneNumber: string | null;
  role: string;
};

type JwtPayload = {
  aud: string;
  exp: number;
  iat: number;
  iss: string;
  jti: string;
  phoneNumber: string | null;
  role: string;
  sub: string;
  tokenType: AuthTokenType;
};

@Injectable()
export class TokenService {
  constructor(private readonly configService: ConfigService) {}

  createTokenPair(user: AuthTokenUser): TokenPair {
    return {
      accessToken: this.signToken(
        user,
        'access',
        AUTH_TOKEN.ACCESS_TOKEN_EXPIRES_IN_SECONDS,
        this.getAccessSecret(),
      ),
      refreshToken: this.signToken(
        user,
        'refresh',
        AUTH_TOKEN.REFRESH_TOKEN_EXPIRES_IN_SECONDS,
        this.getRefreshSecret(),
      ),
    };
  }

  verifyAccessToken(token: string): AuthenticatedUser {
    const payload = this.verifyToken(token, this.getAccessSecret());

    if (payload.tokenType !== 'access') {
      throw new Error('Invalid token type');
    }

    return {
      id: payload.sub,
      phoneNumber: payload.phoneNumber,
      role: payload.role,
    };
  }

  private verifyToken(token: string, secret: string): JwtPayload {
    const tokenParts = token.split('.');

    if (tokenParts.length !== 3) {
      throw new Error('Invalid token');
    }

    const [encodedHeader, encodedPayload, signature] = tokenParts;
    const expectedSignature = createHmac('sha256', secret)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest('base64url');

    if (!this.isSignatureValid(signature, expectedSignature)) {
      throw new Error('Invalid token signature');
    }

    const payload = this.base64UrlDecode<JwtPayload>(encodedPayload);
    const now = Math.floor(Date.now() / 1000);

    if (
      payload.iss !== this.getIssuer() ||
      payload.aud !== this.getAudience() ||
      payload.exp <= now
    ) {
      throw new Error('Invalid token claims');
    }

    return payload;
  }

  private signToken(
    user: AuthTokenUser,
    tokenType: AuthTokenType,
    expiresInSeconds: number,
    secret: string,
  ): string {
    const issuedAt = Math.floor(Date.now() / 1000);
    const payload: JwtPayload = {
      aud: this.getAudience(),
      exp: issuedAt + expiresInSeconds,
      iat: issuedAt,
      iss: this.getIssuer(),
      jti: randomUUID(),
      phoneNumber: user.phoneNumber,
      role: user.role,
      sub: user.id,
      tokenType,
    };

    const header = {
      alg: 'HS256',
      typ: 'JWT',
    };

    const encodedHeader = this.base64UrlEncode(header);
    const encodedPayload = this.base64UrlEncode(payload);
    const signature = createHmac('sha256', secret)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest('base64url');

    return `${encodedHeader}.${encodedPayload}.${signature}`;
  }

  private base64UrlEncode(value: unknown): string {
    return Buffer.from(JSON.stringify(value)).toString('base64url');
  }

  private base64UrlDecode<T>(value: string): T {
    return JSON.parse(Buffer.from(value, 'base64url').toString('utf8')) as T;
  }

  private isSignatureValid(
    signature: string,
    expectedSignature: string,
  ): boolean {
    const signatureBuffer = Buffer.from(signature);
    const expectedSignatureBuffer = Buffer.from(expectedSignature);

    return (
      signatureBuffer.length === expectedSignatureBuffer.length &&
      timingSafeEqual(signatureBuffer, expectedSignatureBuffer)
    );
  }

  private getAccessSecret(): string {
    return this.configService.getOrThrow<string>(AUTH_TOKEN_ENV.ACCESS_SECRET);
  }

  private getRefreshSecret(): string {
    return this.configService.getOrThrow<string>(AUTH_TOKEN_ENV.REFRESH_SECRET);
  }

  private getIssuer(): string {
    return (
      this.configService.get<string>(AUTH_TOKEN_ENV.ISSUER) ?? AUTH_TOKEN.ISSUER
    );
  }

  private getAudience(): string {
    return (
      this.configService.get<string>(AUTH_TOKEN_ENV.AUDIENCE) ??
      AUTH_TOKEN.AUDIENCE
    );
  }
}
