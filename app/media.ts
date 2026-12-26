export const HERO_VIDEO_URL =
  "https://res.cloudinary.com/dhr1korvs/video/upload/agency-copy_hmn0rr.mp4";

export function optimizeVideoUrl(url: string, width = 1280): string {
  if (
    !url.includes("res.cloudinary.com") ||
    !url.includes("/video/upload/") ||
    url.includes("q_auto")
  ) {
    return url;
  }
  return url.replace(
    "/video/upload/",
    `/video/upload/q_auto,vc_auto,w_${width},c_limit/`,
  );
}

export function cloudinaryPoster(
  url: string,
  time = 0,
  width = 1280,
): string {
  if (!url.includes("res.cloudinary.com") || !url.includes("/upload/")) {
    return url;
  }
  return url
    .replace("/upload/", `/upload/so_${time},w_${width},q_auto,f_webp/`)
    .replace(/\.mp4(\?.*)?$/i, ".webp");
}

export function optimizeSanityImage(url: string, width = 1200): string {
  if (!url || !url.includes("cdn.sanity.io/images/")) return url;
  if (url.includes("auto=format")) return url;
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("auto", "format");
    parsed.searchParams.set("fit", "max");
    parsed.searchParams.set("q", "82");
    parsed.searchParams.set("w", String(width));
    return parsed.toString();
  } catch {
    return url;
  }
}

export function cleanImageUrl(src: string): string {
  return src.split("?")[0];
}
