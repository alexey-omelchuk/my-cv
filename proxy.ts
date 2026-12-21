import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { siteConfig } from "./site.config";

// "/" goes to the default language of this deployment (/es or /en).
export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = `/${siteConfig.defaultLocale}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/"],
};
