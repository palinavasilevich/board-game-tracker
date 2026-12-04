import { ROUTES } from "@/src/shared/constants/routes";

/**
 * Turns an untrusted callbackUrl (Auth.js sends an absolute URL) into a path on
 * this site. Only the path, query and hash are kept, so a value like
 * "https://evil.com" or "//evil.com" can never redirect off-site.
 */
export function getSafeCallbackUrl(value: unknown): string {
  if (typeof value !== "string" || !value) return ROUTES.MY_GAMES;

  let url: URL;
  try {
    url = new URL(value, "http://localhost");
  } catch {
    return ROUTES.MY_GAMES;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return ROUTES.MY_GAMES;
  }

  if (url.pathname === ROUTES.LOGIN || url.pathname === ROUTES.SIGNUP) {
    return ROUTES.MY_GAMES;
  }

  return `${url.pathname}${url.search}${url.hash}`;
}
