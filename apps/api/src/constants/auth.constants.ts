import { API_RESPONSE_MESSAGE } from '@repo/schemas/common';

export const AUTH_PASSWORD = {
  BCRYPT_SALT_ROUNDS: 10,
} as const;

export const AUTH_OTP = {
  DIGITS: 6,
  EXPIRES_IN_MINUTES: 10,
  MIN: 100000,
  MAX: 1000000,
} as const;

export const AUTH_RESPONSE_MESSAGES = {
  SIGN_UP_SUCCESS: API_RESPONSE_MESSAGE.SUCCESS,
  LOGIN_SUCCESS: API_RESPONSE_MESSAGE.SUCCESS,
  LOGOUT_SUCCESS: API_RESPONSE_MESSAGE.SUCCESS,
  PROFILE_SUCCESS: API_RESPONSE_MESSAGE.SUCCESS,
  PHONE_ALREADY_EXISTS: 'Phone number is already registered.',
  INVALID_CREDENTIALS: 'Invalid phone number or password.',
} as const;

export const AUTH_TOKEN = {
  ISSUER: 'fidusia-api',
  AUDIENCE: 'fidusia-clients',
  ACCESS_TOKEN_EXPIRES_IN_SECONDS: 15 * 60,
  REFRESH_TOKEN_EXPIRES_IN_SECONDS: 30 * 24 * 60 * 60,
} as const;

export const AUTH_TOKEN_ENV = {
  ACCESS_SECRET: 'jwt.accessSecret',
  REFRESH_SECRET: 'jwt.refreshSecret',
  ISSUER: 'jwt.issuer',
  AUDIENCE: 'jwt.audience',
} as const;
