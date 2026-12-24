import type { MetadataRoute } from "next";
import { aboutMedia, aboutTeam } from "./about-data";
import { caseStudySpecs } from "./case-study-data";
import { pillars, services, url } from "./data";
import { articles, extractBodyImages, projects } from "./editorial";
import { isPillarSlug, pillarContent } from "./pillar-content";
import { sectors } from "./sectors";
import { DEFAULT_OG_IMAGE, absUrl } from "./site";
import {
  ABOUT_VIDEOS,
  CLOSING_VIDEOS,
  HERO_SHOWREEL_VIDEO,
  IST_SOLAR_VERTICAL_VIDEO,
  REEL_VIDEOS,
  toSitemapVideo,
} from "./video-catalog";

export const revalidate = 300;

const BUILD_DATE = new Date("2026-12-22T00:00:00+01:00");

function dedupeImages(list: (string | undefined)[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of list) {
    if (!item) continue;
    const cleaned = absUrl(item, { stripQuery: true });
    if (!seen.has(cleaned)) {
      seen.add(cleaned);
      out.push(cleaned);
    }
  }
  return out;
}

const blogThumbOverrides: Record<string, string> = {
  "where-websites-lose-customers": "/reel/4.webp",
  "after-hours-enquiries": "/nav/artificial-intelligence.webp",
  "memorable-campaigns": "/reel/5.webp",
  "lead-quality": "/nav/marketing-growth.webp",
  "website-migration": "/work/ideal.webp",
  checkout: "/work/itshop-mobile.webp",
  "pilot-ai": "/nav/artificial-intelligence.webp",
  "video-openings": "/nav/creative-production.webp",
};

const clientLogos = [
  "/clients/service-centre.png",
  "/clients/globe.png",
  "/clients/itshop.png",
  "/clients/ideal-solutions.png",
  "/clients/auxano.png",
  "/clients/energychain.png",
  "/clients/noahsark.png",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await articles();

  const homeEntry: MetadataRoute.Sitemap[number] = {
    url: absUrl("/"),
    lastModified: BUILD_DATE,
    changeFrequency: "weekly",
    priority: 1,
    images: dedupeImages([
      DEFAULT_OG_IMAGE,
      HERO_SHOWREEL_VIDEO.thumbnail_loc,
      ...clientLogos,
      "/work/ist.webp",
      "/work/ist-mobile.webp",
      "/work/ideal.webp",
      "/work/ideal-mobile.webp",
      "/work/auxano.webp",
      "/work/auxano-mobile.webp",
      "/work/itshop.webp",
      "/work/itshop-mobile.webp",
      "/approach/kova-desktop.webp",
      "/approach/kova-mobile.webp",
      ...sectors.map((s) => `/industries/${s.slug}.webp`),
    ]),
    videos: [
      toSitemapVideo(HERO_SHOWREEL_VIDEO),
      ...REEL_VIDEOS.map(toSitemapVideo),
      ...CLOSING_VIDEOS.map(toSitemapVideo),
    ],
  };

  const servicesHubEntry: MetadataRoute.Sitemap[number] = {
    url: absUrl("/services"),
    lastModified: BUILD_DATE,
    changeFrequency: "weekly",
    priority: 0.9,
    images: dedupeImages([
      ...pillars.map((p) => `/nav/${p.slug}.webp`),
      "/reel/5.webp",
      "/0.webp",
      "/1.webp",
      "/work/energychain.webp",
      "/reel/2.webp",
      "/reel/6.webp",
      "/work/ist.webp",
      "/work/itshop-mobile.webp",
      "/work/ideal.webp",
      "/reel/1.webp",
      "/work/auxano.webp",
    ]),
    videos: [toSitemapVideo(REEL_VIDEOS[6])],
  };

  const workHubEntry: MetadataRoute.Sitemap[number] = {
    url: absUrl("/work"),
    lastModified: BUILD_DATE,
    changeFrequency: "weekly",
    priority: 0.9,
    images: dedupeImages(projects.map((p) => p.image)),
  };

  const aboutEntry: MetadataRoute.Sitemap[number] = {
    url: absUrl("/about"),
    lastModified: BUILD_DATE,
    changeFrequency: "monthly",
    priority: 0.85,
    images: dedupeImages([
      aboutMedia.showreel.poster,
      aboutMedia.floatingGallery.poster,
      ...aboutTeam.map((m) => m.photo),
    ]),
    videos: ABOUT_VIDEOS.map(toSitemapVideo),
  };

  const blogHubEntry: MetadataRoute.Sitemap[number] = {
    url: absUrl("/blog"),
    lastModified: BUILD_DATE,
    changeFrequency: "weekly",
    priority: 0.85,
    images: dedupeImages(
      posts.map(
        (post) =>
          post.coverImage?.url ||
          blogThumbOverrides[post.slug] ||
          `/pillars/${post.service}-1.webp`,
      ),
    ),
  };

  const contactEntry: MetadataRoute.Sitemap[number] = {
    url: absUrl("/contact"),
    lastModified: BUILD_DATE,
    changeFrequency: "monthly",
    priority: 0.8,
    images: dedupeImages([DEFAULT_OG_IMAGE]),
  };

  const pillarEntries: MetadataRoute.Sitemap = pillars.map((p) => {
    const galleryImgs = isPillarSlug(p.slug)
      ? [
          pillarContent[p.slug].hero.poster,
          ...pillarContent[p.slug].gallery.items.map((item) => item.image),
        ]
      : [];
    return {
      url: absUrl(url(p)),
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.85,
      images: dedupeImages([`/nav/${p.slug}.webp`, ...galleryImgs]),
    };
  });

  const subServiceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: absUrl(url(s)),
    lastModified: BUILD_DATE,
    changeFrequency: "monthly",
    priority: 0.8,
    images: dedupeImages([
      `/pillars/${s.slug}-1.webp`,
      `/pillars/${s.slug}-2.webp`,
      `/pillars/${s.slug}-3.webp`,
    ]),
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((p) => {
    const spec = caseStudySpecs[p.slug];
    const imgs = dedupeImages([
      p.image,
      spec?.desktopImage,
      spec?.mobileImage,
      spec?.heroVideo?.poster,
    ]);
    const videos: MetadataRoute.Sitemap[number]["videos"] = [];
    if (spec?.heroVideo) {
      videos.push(
        toSitemapVideo({
          title: `${p.name} — ${spec.serviceName}`,
          description: spec.heroHeadline,
          thumbnail_loc: absUrl(spec.heroVideo.poster, { stripQuery: true }),
          content_loc: spec.heroVideo.src,
          publication_date: "2026-02-01T00:00:00+01:00",
        }),
      );
    }
    if (p.slug === "ist-solar-video") {
      videos.push(toSitemapVideo(IST_SOLAR_VERTICAL_VIDEO));
    }
    return {
      url: absUrl(`/work/${p.slug}`),
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.75,
      images: imgs,
      ...(videos.length > 0 ? { videos } : {}),
    };
  });

  const articleEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const thumb =
      post.coverImage?.url ||
      blogThumbOverrides[post.slug] ||
      `/pillars/${post.service}-1.webp`;
    const lastMod =
      post.publishedAt && !Number.isNaN(new Date(post.publishedAt).getTime())
        ? new Date(post.publishedAt)
        : BUILD_DATE;
    return {
      url: absUrl(`/blog/${post.slug}`),
      lastModified: lastMod,
      changeFrequency: "monthly",
      priority: post.clusterRole === "pillar" ? 0.75 : 0.7,
      images: dedupeImages([thumb, ...extractBodyImages(post.body)]),
    };
  });

  return [
    homeEntry,
    servicesHubEntry,
    workHubEntry,
    aboutEntry,
    blogHubEntry,
    contactEntry,
    ...pillarEntries,
    ...subServiceEntries,
    ...projectEntries,
    ...articleEntries,
  ];
}
