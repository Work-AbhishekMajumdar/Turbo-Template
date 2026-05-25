import { NextResponse } from "next/server";
import {
  GOOGLE_ACCESS_TOKEN_COOKIE,
  GOOGLE_REFRESH_TOKEN_COOKIE,
  GOOGLE_USER_COOKIE,
} from "@/lib/google-auth";

export async function POST() {
  const response = NextResponse.json({ success: true });

  response.cookies.delete(GOOGLE_ACCESS_TOKEN_COOKIE);
  response.cookies.delete(GOOGLE_REFRESH_TOKEN_COOKIE);
  response.cookies.delete(GOOGLE_USER_COOKIE);

  return response;
}
