import { aboutPrinciples, aboutTeam } from "../about-data";
import { pillars, services, url } from "../data";
import { articles, projects } from "../editorial";
import { HOME_FAQS } from "../schema";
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
    `# ${SITE_NAME} — Full Knowledge Base`,
    "",
    `> ${SITE_TAGLINE} ${SITE_DESCRIPTION}`,
    "",
    `- Canonical URL: ${SITE_URL}`,
    `- Location: Nigeria (West Africa Time, serving Nigeria, Africa, UK, US & worldwide)`,
    `- Email: ${SITE_EMAIL}`,
    `- Phone: ${SITE_PHONE} (08160799990)`,
    `- WhatsApp: ${SITE_WHATSAPP}`,
    `- Contact Form: ${SITE_URL}/contact`,
    `- Concise Index: ${SITE_URL}/llms.txt`,
    `- Media Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
    "## Frequently Asked Questions",
  ];

  for (const [q, a] of HOME_FAQS) {
    lines.push("", `### ${q}`, a);
  }

  lines.push("", "## Operating Principles");
  for (const pr of aboutPrinciples) {
    lines.push(`- **${pr.num}. ${pr.title}** ${pr.body}`);
  }

  lines.push("", "## Leadership & Team");
  for (const m of aboutTeam) {
    lines.push(`- **${m.name || m.role}** — ${m.role} (${m.discipline})`);
  }

  lines.push("", "## Service Pillars & Capabilities");
  for (const p of pillars) {
    lines.push(
      "",
      `### ${p.name}`,
      `URL: ${SITE_URL}${url(p)}`,
      `Headline: ${p.line}`,
      "",
      p.intro,
      "",
      p.detail,
      "",
      `**Q: ${p.q}**`,
      `A: ${p.a}`,
    );

    for (const s of services.filter((item) => item.i === p.i)) {
      lines.push(
        "",
        `#### ${s.name}`,
        `URL: ${SITE_URL}${url(s)}`,
        `Tagline: ${s.line}`,
        s.intro,
        `Deliverables: ${s.offer.join("; ")}`,
        `Detail: ${s.detail}`,
        `Q: ${s.q}`,
        `A: ${s.a}`,
      );
    }
  }

  lines.push("", "## Case Studies");
  for (const proj of projects) {
    lines.push(
      "",
      `### ${proj.name}`,
      `URL: ${SITE_URL}/work/${proj.slug}`,
      `Practice: ${proj.credit}`,
      `Headline: ${proj.headline}`,
      `- Challenge: ${proj.challenge}`,
      `- Approach: ${proj.choice}`,
      `- Execution: ${proj.execution}`,
      `- Outcome: ${proj.outcome}`,
    );
  }

  lines.push("", "## Insights & Topic Clusters");
  for (const post of posts) {
    lines.push(
      "",
      `### ${post.title}`,
      `URL: ${SITE_URL}/blog/${post.slug}`,
      `Role: ${post.clusterRole === "pillar" ? "Pillar Guide" : "Cluster Article"}`,
      post.intro,
    );
    if (post.keyTakeaways?.length) {
      lines.push("Key takeaways:");
      for (const kt of post.keyTakeaways) lines.push(`- ${kt}`);
    }
    if (post.faqs?.length) {
      for (const faq of post.faqs) {
        lines.push(`- Q: ${faq.question}`, `  A: ${faq.answer}`);
      }
    }
  }

  return new Response(lines.join("\n") + "\n", {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
