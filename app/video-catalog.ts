import type { MetadataRoute } from "next";
import { aboutDisciplines, aboutMedia } from "./about-data";
import { closingFilms } from "./closing-media";
import { HERO_VIDEO_URL, cloudinaryPoster } from "./media";
import { reels } from "./reels";
import { absUrl } from "./site";

export type VideoEntry = {
  title: string;
  description: string;
  thumbnail_loc: string;
  content_loc: string;
  publication_date: string;
};

export const IST_SOLAR_HORIZONTAL_URL =
  "https://res.cloudinary.com/dhr1korvs/video/upload/v1797844974/Integrated_Solar_-_Cinematic_q7qzja.mp4";
export const IST_SOLAR_VERTICAL_URL =
  "https://res.cloudinary.com/dhr1korvs/video/upload/v1797844974/Integrated_Solar_-_Vertical_9x16_ti2lzt.mp4";

export const HERO_SHOWREEL_VIDEO: VideoEntry = {
  title: "Nobizara Creative AI Agency Showreel",
  description:
    "Showreel showcasing Nobizara enterprise websites, custom AI systems, mobile applications, and AI-powered creative campaigns built in Nigeria.",
  thumbnail_loc: cloudinaryPoster(HERO_VIDEO_URL, 0, 1400),
  content_loc: HERO_VIDEO_URL,
  publication_date: "2026-01-15T00:00:00+01:00",
};

export const REEL_VIDEOS: VideoEntry[] = [
  {
    title: "Skincare Product AI Commercial",
    description:
      "Cinematic skincare product commercial produced with AI scene direction and lighting continuity.",
    thumbnail_loc: absUrl("/reel/0.webp"),
    content_loc: reels[0],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
  {
    title: "Electric Sports Car Commercial",
    description:
      "High-contrast electric sports car commercial demonstrating automotive motion and reflective grading.",
    thumbnail_loc: absUrl("/reel/1.webp"),
    content_loc: reels[1],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
  {
    title: "Artificial Intelligence Product Film",
    description:
      "Product film illustrating enterprise AI automation, workflow intelligence, and executive decision support.",
    thumbnail_loc: absUrl("/reel/2.webp"),
    content_loc: reels[2],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
  {
    title: "Mobile Application Product Commercial",
    description:
      "Studio mobile app showcase presenting modern product UI flows and tactile screen choreography.",
    thumbnail_loc: absUrl("/reel/3.webp"),
    content_loc: reels[3],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
  {
    title: "Digital Product Showreel",
    description:
      "Architectural digital product reel highlighting enterprise web platforms and software interfaces.",
    thumbnail_loc: absUrl("/reel/4.webp"),
    content_loc: reels[4],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
  {
    title: "Couture Fashion AI Commercial",
    description:
      "Editorial fashion commercial crafted through directed AI photography and controlled motion sequences.",
    thumbnail_loc: absUrl("/reel/5.webp"),
    content_loc: reels[5],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
  {
    title: "Nobizara Studio Capability Reel",
    description:
      "Three rotating flagship devices uniting AI systems, fintech products, and luxury creative production.",
    thumbnail_loc: absUrl("/reel/6.webp"),
    content_loc: reels[6],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
];

export const CLOSING_VIDEOS: VideoEntry[] = [
  {
    title: "Connected Apps Trio Film",
    description:
      "Layered three-device floating showcase uniting operational workflows, executive views, and customer apps.",
    thumbnail_loc: absUrl("/work/connected-apps-film.webp"),
    content_loc: closingFilms[0],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
  {
    title: "Architectural Digital Platform Film",
    description:
      "Cinematic laptop camera movement introducing Nobizara enterprise digital platforms and software engineering.",
    thumbnail_loc: absUrl("/work/architectural-platform-film.webp"),
    content_loc: closingFilms[1],
    publication_date: "2026-01-15T00:00:00+01:00",
  },
];

export const ABOUT_VIDEOS: VideoEntry[] = [
  {
    title: "Nobizara Creative Motion Graphics Commercial",
    description:
      "Motion graphics showreel featuring floating design systems, enterprise websites, AI interfaces, and campaigns.",
    thumbnail_loc: absUrl(aboutMedia.showreel.poster),
    content_loc: aboutMedia.showreel.src,
    publication_date: "2026-02-01T00:00:00+01:00",
  },
  {
    title: "Nobizara Creative Studio Culture Gallery",
    description:
      "Looping visual gallery illustrating the multidisciplinary culture across design, AI, engineering, and marketing.",
    thumbnail_loc: absUrl(aboutMedia.floatingGallery.poster),
    content_loc: aboutMedia.floatingGallery.src,
    publication_date: "2026-02-01T00:00:00+01:00",
  },
  ...aboutDisciplines.map((d) => ({
    title: `Nobizara ${d.title} Preview`,
    description: d.description,
    thumbnail_loc: absUrl(d.poster),
    content_loc: d.video,
    publication_date: "2026-02-01T00:00:00+01:00",
  })),
];

export const IST_SOLAR_VERTICAL_VIDEO: VideoEntry = {
  title: "Integrated Solutions Technology AI Solar Advert (Vertical 9:16)",
  description:
    "Individually reframed 9:16 vertical mobile cut of the Integrated Solutions Technology solar financing campaign.",
  thumbnail_loc: cloudinaryPoster(IST_SOLAR_VERTICAL_URL, 8, 720),
  content_loc: IST_SOLAR_VERTICAL_URL,
  publication_date: "2026-02-15T00:00:00+01:00",
};

export function toSitemapVideo(
  entry: VideoEntry,
): NonNullable<MetadataRoute.Sitemap[number]["videos"]>[number] {
  return {
    title: entry.title,
    description: entry.description,
    thumbnail_loc: entry.thumbnail_loc,
    content_loc: entry.content_loc,
    publication_date: entry.publication_date,
    family_friendly: "yes",
    live: "no",
  };
}
