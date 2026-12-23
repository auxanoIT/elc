export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.SITE_URL ||
  "https://nobizara.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Nobizara";
export const SITE_TAGLINE = "Designed to Move Business Forward.";
export const SITE_DESCRIPTION =
  "A Nigerian creative AI and digital technology agency building enterprise websites, custom AI systems, mobile applications, and high-performing marketing campaigns.";
export const SITE_PHONE = "+2348160799990";
export const SITE_WHATSAPP = "https://wa.me/2348160799990";
export const SITE_EMAIL = process.env.CONTACT_EMAIL || "admin@nobizara.com";
export const DEFAULT_OG_IMAGE = "/opengraph-image.png";

export function absUrl(
  path: string,
  options?: { stripQuery?: boolean },
): string {
  const stripQuery = options?.stripQuery ?? false;
  if (/^https?:\/\//i.test(path)) {
    return stripQuery ? path.split("?")[0] : path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const cleaned = stripQuery ? normalized.split("?")[0] : normalized;
  return `${SITE_URL}${cleaned}`;
}
