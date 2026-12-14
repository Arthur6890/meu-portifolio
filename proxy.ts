import { NextResponse, type NextRequest } from "next/server";

// "/" goes to Portuguese for visitors whose browser prefers it, English for everyone else.
export function proxy(request: NextRequest) {
  const prefersPt = request.headers.get("accept-language")?.toLowerCase().startsWith("pt");
  return NextResponse.redirect(new URL(prefersPt ? "/pt" : "/en", request.url));
}

export const config = { matcher: "/" };
