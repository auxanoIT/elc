import { aboutTeam } from "../about-data";
import { pillars, services, url } from "../data";
import { articles, projects } from "../editorial";
import {
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_TAGLINE,
  SITE_URL,
  SITE_WHATSAPP,
} from "../site";

export const revalidate = 3600;

export async function GET() {
  const posts = await articles();
  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_TAGLINE} ${SITE_DESCRIPTION}`,
    "",
    `- Website: ${SITE_URL}`,
    `- Location: Nigeria (West Africa Time, serving worldwide)`,
    `- Email: ${SITE_EMAIL}`,
    `- Phone: ${SITE_PHONE} (08160799990)`,
    `- WhatsApp: ${SITE_WHATSAPP}`,
    `- Project Brief: ${SITE_URL}/contact`,
    `- Full Knowledge Base: ${SITE_URL}/llms-full.txt`,
    `- Sitemap (with images & videos): ${SITE_URL}/sitemap.xml`,
    "",
    "## Core Pages",
    `- [Home](${SITE_URL}/): Overview of Nobizara, showreel, selected work, approach, and service pillars.`,
    `- [Services](${SITE_URL}/services): All four service pillars and 20 specialised capabilities.`,
    `- [Work & Case Studies](${SITE_URL}/work): Enterprise websites, mobile apps, custom AI systems, and AI video campaigns.`,
    `- [About Nobizara](${SITE_URL}/about): Mission, operating principles, and leadership roster.`,
    `- [Insights & Blog](${SITE_URL}/blog): Topic-clustered guides on digital products, AI, creative production, and growth.`,
    `- [Start a Project](${SITE_URL}/contact): Submit a project enquiry for scope, timeline, and budget range.`,
    "",
    "## Service Pillars & Specialised Services",
  ];

  for (const p of pillars) {
    lines.push("", `### [${p.name}](${SITE_URL}${url(p)})`, p.intro);
    for (const s of services.filter((item) => item.i === p.i)) {
      lines.push(`- [${s.name}](${SITE_URL}${url(s)}): ${s.intro}`);
    }
  }

  lines.push("", "## Case Studies");
  for (const proj of projects) {
    lines.push(
      `- [${proj.name}](${SITE_URL}/work/${proj.slug}): ${proj.headline} (${proj.credit})`,
    );
  }

  lines.push("", "## Insights & Guides");
  for (const post of posts) {
    const role = post.clusterRole === "pillar" ? "Pillar Guide" : "Article";
    lines.push(
      `- [${post.title}](${SITE_URL}/blog/${post.slug}) (${role}): ${post.intro}`,
    );
  }

  lines.push("", "## Leadership & Team");
  for (const member of aboutTeam) {
    lines.push(
      `- **${member.name || member.role}** — ${member.role} (${member.discipline})`,
    );
  }

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
