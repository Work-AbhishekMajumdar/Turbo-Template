export const GOOGLE_AUTH_STATE_COOKIE = "fidusia_google_oauth_state";
export const GOOGLE_USER_COOKIE = "fidusia_google_user";
export const GOOGLE_ACCESS_TOKEN_COOKIE = "fidusia_access_token";
export const GOOGLE_REFRESH_TOKEN_COOKIE = "fidusia_refresh_token";

export type GoogleUser = {
  id: string;
  email: string;
  name: string;
  picture?: string;
  role?: string;
};

export type ApiLoginResponse = {
  success: boolean;
  message?: string;
  data?: {
    user: {
      id: string;
      name: string;
      phoneNumber: string | null;
      isVerified: boolean;
      role: string;
    };
    accessToken: string;
    refreshToken: string;
  };
};

export function getGoogleRedirectUri(requestUrl: string) {
  return (
    process.env.GOOGLE_REDIRECT_URI ??
    new URL("/api/auth/google/callback", requestUrl).toString()
  );
}

export function getGoogleAuthConfig(requestUrl: string) {
  return {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    redirectUri: getGoogleRedirectUri(requestUrl),
  };
}

export function encodeGoogleUser(user: GoogleUser) {
  return Buffer.from(JSON.stringify(user)).toString("base64url");
}

export function decodeGoogleUser(value: string): GoogleUser | null {
  try {
    return JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as GoogleUser;
  } catch {
    return null;
  }
}

export function getApiBaseUrl() {
  return process.env.FIDUSIA_API_URL ?? "http://localhost:7000";
}
