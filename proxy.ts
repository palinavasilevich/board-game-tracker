import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// Next.js 16 renamed the `middleware` file convention to `proxy`.
// The `authorized` callback in auth.config redirects guests to the sign-in page.
export const { auth: proxy } = NextAuth(authConfig);

export const config = {
  matcher: ["/my-games/:path*", "/friends/:path*", "/profile/:path*"],
};
