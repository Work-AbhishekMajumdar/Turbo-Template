import {
  Body,
  Controller,
  Headers,
  HttpCode,
  HttpStatus,
  Get,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  loginDataSchema,
  loginRequestSchema,
  logoutDataSchema,
  profileDataSchema,
  signUpDataSchema,
  signUpRequestSchema,
  type LoginRequest,
  type LoginResponse,
  type LogoutResponse,
  type ProfileResponse,
  type SignUpRequest,
  type SignUpResponse,
} from '@repo/schemas/auth';
import { validateResponse } from '@repo/schemas/common';
import { API_PATHS } from '../constants/api.constant';
import { zodPipeline } from '../common/pipes/zod-validation.pipe';
import { AuthService } from './auth.service';
import { AUTH_RESPONSE_MESSAGES } from '../constants/auth.constants';
import {
  AccessTokenGuard,
  type AuthenticatedRequest,
} from './guards/access-token.guard';

@Controller(API_PATHS.AUTH.ROOT)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post(API_PATHS.AUTH.SIGN_UP)
  @HttpCode(HttpStatus.CREATED)
  async signUp(
    @Body(zodPipeline(signUpRequestSchema)) signUpDto: SignUpRequest,
  ): Promise<SignUpResponse> {
    const data = await this.authService.signUp(signUpDto);

    return validateResponse(
      signUpDataSchema,
      data,
      AUTH_RESPONSE_MESSAGES.SIGN_UP_SUCCESS,
    );
  }

  @Post(API_PATHS.AUTH.LOGIN)
  @HttpCode(HttpStatus.OK)
  async login(
    @Body(zodPipeline(loginRequestSchema)) loginDto: LoginRequest,
  ): Promise<LoginResponse> {
    const data = await this.authService.login(loginDto);

    return validateResponse(
      loginDataSchema,
      data,
      AUTH_RESPONSE_MESSAGES.LOGIN_SUCCESS,
    );
  }

  @Post(API_PATHS.AUTH.GOOGLE)
  @HttpCode(HttpStatus.OK)
  async googleLogin(
    @Body()
    googleUserDto: {
      googleId: string;
      email: string;
      name: string;
      avatar?: string;
    },
    @Headers('x-google-auth-secret') authSecret?: string,
  ): Promise<LoginResponse> {
    const data = await this.authService.googleLogin(googleUserDto, authSecret);

    return validateResponse(
      loginDataSchema,
      data,
      AUTH_RESPONSE_MESSAGES.LOGIN_SUCCESS,
    );
  }

  @Post(API_PATHS.AUTH.LOGOUT)
  @HttpCode(HttpStatus.OK)
  logout(): LogoutResponse {
    const data = this.authService.logout();

    return validateResponse(
      logoutDataSchema,
      data,
      AUTH_RESPONSE_MESSAGES.LOGOUT_SUCCESS,
    );
  }

  @Get(API_PATHS.AUTH.PROFILE)
  @UseGuards(AccessTokenGuard)
  @HttpCode(HttpStatus.OK)
  async profile(
    @Req() request: AuthenticatedRequest,
  ): Promise<ProfileResponse> {
    const data = await this.authService.getProfile(request.user.id);

    return validateResponse(
      profileDataSchema,
      data,
      AUTH_RESPONSE_MESSAGES.PROFILE_SUCCESS,
    );
  }
}
