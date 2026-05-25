import { NextRequest, NextResponse } from "next/server";
import {
  type ApiLoginResponse,
  encodeGoogleUser,
  getApiBaseUrl,
  getGoogleAuthConfig,
  GOOGLE_ACCESS_TOKEN_COOKIE,
  GOOGLE_AUTH_STATE_COOKIE,
  GOOGLE_REFRESH_TOKEN_COOKIE,
  GOOGLE_USER_COOKIE,
  type GoogleUser,
} from "@/lib/google-auth";

type GoogleTokenResponse = {
  access_token?: string;
  error?: string;
  error_description?: string;
};

type GoogleUserInfoResponse = {
  sub: string;
  email: string;
  name?: string;
  picture?: string;
};

function redirectWithError(requestUrl: string, error: string) {
  return NextResponse.redirect(new URL(`/?auth_error=${error}`, requestUrl));
}

export async function GET(request: NextRequest) {
  const requestUrl = request.url;
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const expectedState = request.cookies.get(GOOGLE_AUTH_STATE_COOKIE)?.value;

  if (searchParams.get("error")) {
    return redirectWithError(requestUrl, "google_cancelled");
  }

  if (!code || !state || !expectedState || state !== expectedState) {
    return redirectWithError(requestUrl, "google_invalid_state");
  }

  const { clientId, clientSecret, redirectUri } = getGoogleAuthConfig(requestUrl);

  if (!clientId || !clientSecret) {
    return redirectWithError(requestUrl, "google_credentials_not_configured");
  }

  const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri,
    }),
  });

  const tokenData = (await tokenResponse.json()) as GoogleTokenResponse;

  if (!tokenResponse.ok || !tokenData.access_token) {
    return redirectWithError(requestUrl, "google_token_exchange_failed");
  }

  const userInfoResponse = await fetch(
    "https://www.googleapis.com/oauth2/v3/userinfo",
    {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
      },
    }
  );

  if (!userInfoResponse.ok) {
    return redirectWithError(requestUrl, "google_profile_fetch_failed");
  }

  const profile = (await userInfoResponse.json()) as GoogleUserInfoResponse;
  const apiResponse = await fetch(`${getApiBaseUrl()}/api/v1/auth/google`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.GOOGLE_AUTH_WEBHOOK_SECRET
        ? { "x-google-auth-secret": process.env.GOOGLE_AUTH_WEBHOOK_SECRET }
        : {}),
    },
    body: JSON.stringify({
      googleId: profile.sub,
      email: profile.email,
      name: profile.name ?? profile.email,
      avatar: profile.picture,
    }),
  });
  const apiData = (await apiResponse.json()) as ApiLoginResponse;

  if (!apiResponse.ok || !apiData.success || !apiData.data) {
    return redirectWithError(requestUrl, "google_database_sync_failed");
  }

  const user: GoogleUser = {
    id: apiData.data.user.id,
    email: profile.email,
    name: apiData.data.user.name,
    picture: profile.picture,
    role: apiData.data.user.role,
  };

  const response = NextResponse.redirect(new URL("/?auth=google_success", requestUrl));
  response.cookies.delete(GOOGLE_AUTH_STATE_COOKIE);
  response.cookies.set(GOOGLE_USER_COOKIE, encodeGoogleUser(user), {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  response.cookies.set(GOOGLE_ACCESS_TOKEN_COOKIE, apiData.data.accessToken, {
    httpOnly: true,
    maxAge: 60 * 60,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });
  response.cookies.set(GOOGLE_REFRESH_TOKEN_COOKIE, apiData.data.refreshToken, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}
