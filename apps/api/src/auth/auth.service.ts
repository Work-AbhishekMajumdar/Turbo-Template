import {
  BadRequestException,
  ConflictException,
  Injectable,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Prisma, UserRole } from '@prisma/client';
import { randomUUID } from 'node:crypto';
import type {
  LoginData,
  LoginRequest,
  LogoutData,
  ProfileData,
  SignUpData,
  SignUpRequest,
} from '@repo/schemas/auth';
import { AppLoggerService } from '../common/logger';
import { PrismaService } from '../prisma/prisma.service';
import { AUTH_RESPONSE_MESSAGES } from '../constants/auth.constants';
import { OtpService } from './services/otp.service';
import { PasswordService } from './services/password.service';
import { TokenService } from './services/token.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly passwordService: PasswordService,
    private readonly otpService: OtpService,
    private readonly tokenService: TokenService,
    private readonly logger: AppLoggerService,
    private readonly configService: ConfigService,
  ) {
    this.logger.setContext(AuthService.name);
  }

  async signUp(signUpDto: SignUpRequest): Promise<SignUpData> {
    const name = signUpDto.name.trim();
    const phoneNumber = signUpDto.phoneNumber.trim();
    const password = await this.passwordService.hash(signUpDto.password);
    const otp = this.otpService.generate();

    try {
      const user = await this.prisma.user.create({
        data: {
          name,
          phone: phoneNumber,
          password,
          isVerified: false,
          registrationMeta: {
            signUpOtp: {
              hash: otp.hash,
              expiresAt: otp.expiresAt.toISOString(),
            },
          },
        },
        select: {
          id: true,
          name: true,
          phone: true,
          isVerified: true,
        },
      });

      this.otpService.logSignUpOtp(phoneNumber, otp.code);

      return {
        user: {
          id: user.id,
          name: user.name,
          phoneNumber: user.phone,
          isVerified: user.isVerified,
        },
      };
    } catch (error) {
      if (this.isUniqueConstraintError(error)) {
        this.logger.warn({
          msg: 'Sign-up rejected because phone number already exists',
          phoneNumber,
        });
        throw new ConflictException(
          AUTH_RESPONSE_MESSAGES.PHONE_ALREADY_EXISTS,
        );
      }

      throw error;
    }
  }

  async login(loginDto: LoginRequest): Promise<LoginData> {
    const phoneNumber = loginDto.phoneNumber.trim();
    const user = await this.prisma.user.findUnique({
      where: {
        phone: phoneNumber,
      },
      select: {
        id: true,
        name: true,
        phone: true,
        password: true,
        isVerified: true,
        role: true,
      },
    });

    if (!user) {
      this.logger.warn({
        msg: 'Login rejected because user was not found',
        phoneNumber,
      });
      throw new UnauthorizedException(
        AUTH_RESPONSE_MESSAGES.INVALID_CREDENTIALS,
      );
    }

    const isPasswordValid = await this.passwordService.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      this.logger.warn({
        msg: 'Login rejected because password was invalid',
        userId: user.id,
        phoneNumber,
      });
      throw new UnauthorizedException(
        AUTH_RESPONSE_MESSAGES.INVALID_CREDENTIALS,
      );
    }

    const tokens = this.tokenService.createTokenPair({
      id: user.id,
      phoneNumber: user.phone,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        phoneNumber: user.phone,
        isVerified: user.isVerified,
        role: user.role,
      },
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  async googleLogin(
    googleUserDto: {
      googleId: string;
      email: string;
      name: string;
      avatar?: string;
    },
    authSecret?: string,
  ): Promise<LoginData> {
    const configuredSecret = this.configService.get<string>(
      'GOOGLE_AUTH_WEBHOOK_SECRET',
    );

    if (configuredSecret && authSecret !== configuredSecret) {
      throw new ForbiddenException('Invalid Google auth secret');
    }

    const email = googleUserDto.email?.trim().toLowerCase();
    const googleId = googleUserDto.googleId?.trim();

    if (!email || !googleId) {
      throw new BadRequestException('Google id and email are required');
    }

    const name = googleUserDto.name?.trim() || email;
    const password = await this.passwordService.hash(randomUUID());

    const user = await this.prisma.user.upsert({
      where: {
        email,
      },
      create: {
        name,
        email,
        password,
        avatar: googleUserDto.avatar,
        isVerified: true,
        role: UserRole.USER,
        registrationMeta: {
          provider: 'google',
          googleId,
        },
      },
      update: {
        name,
        avatar: googleUserDto.avatar,
        isVerified: true,
        registrationMeta: {
          provider: 'google',
          googleId,
        },
      },
      select: {
        id: true,
        name: true,
        phone: true,
        isVerified: true,
        role: true,
      },
    });

    const tokens = this.tokenService.createTokenPair({
      id: user.id,
      phoneNumber: user.phone,
      role: user.role,
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        phoneNumber: user.phone,
        isVerified: user.isVerified,
        role: user.role,
      },
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  logout(): LogoutData {
    return {
      loggedOut: true,
    };
  }

  async getProfile(userId: string): Promise<ProfileData> {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        avatar: true,
        isVerified: true,
        role: true,
        source: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phoneNumber: user.phone,
        avatar: user.avatar,
        isVerified: user.isVerified,
        role: user.role,
        source: user.source,
        createdAt: user.createdAt.toISOString(),
        updatedAt: user.updatedAt.toISOString(),
      },
    };
  }

  private isUniqueConstraintError(error: unknown): boolean {
    return (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2002'
    );
  }
}
