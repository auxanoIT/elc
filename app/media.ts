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

export function cleanImageUrl(src: string): string {
  return src.split("?")[0];
}
