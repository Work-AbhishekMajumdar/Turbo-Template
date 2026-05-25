import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import {
  getGoogleAuthConfig,
  GOOGLE_AUTH_STATE_COOKIE,
} from "@/lib/google-auth";

export async function GET(request: NextRequest) {
  const { clientId, redirectUri } = getGoogleAuthConfig(request.url);

  if (!clientId) {
    return NextResponse.redirect(
      new URL("/?auth_error=google_client_not_configured", request.url)
    );
  }

  const state = randomBytes(24).toString("base64url");
  const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");

  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("response_type", "code");
  authUrl.searchParams.set("scope", "openid email profile");
  authUrl.searchParams.set("state", state);
  authUrl.searchParams.set("prompt", "select_account");

  const response = NextResponse.redirect(authUrl);
  response.cookies.set(GOOGLE_AUTH_STATE_COOKIE, state, {
    httpOnly: true,
    maxAge: 10 * 60,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return response;
}

