import { NextResponse, type NextRequest } from "next/server";

/** Sends the bare domain to the visitor's language. Every other URL is left alone. */
export function proxy(request: NextRequest) {
  const first = request.headers.get("accept-language")?.split(",")[0].trim().toLowerCase() ?? "";
  const locale = first.startsWith("ar") ? "ar" : "en";
  const response = NextResponse.redirect(new URL(`/${locale}`, request.url));
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = { matcher: "/" };
