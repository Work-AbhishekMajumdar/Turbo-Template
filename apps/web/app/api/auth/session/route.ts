import { NextRequest, NextResponse } from "next/server";
import { decodeGoogleUser, GOOGLE_USER_COOKIE } from "@/lib/google-auth";

export async function GET(request: NextRequest) {
  const encodedUser = request.cookies.get(GOOGLE_USER_COOKIE)?.value;
  const user = encodedUser ? decodeGoogleUser(encodedUser) : null;

  return NextResponse.json({
    authenticated: Boolean(user),
    user,
  });
}
