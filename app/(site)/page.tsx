import { Approach } from "../approach";
import { Reasons } from "../reasons";
import { Showcase } from "../showcase";
import { Json } from "../blocks";
import { FilmHero } from "../ui";
import { Industries, Trust, Invitation, StoryImage } from "../closing";
import { features } from "../features";
import { reels } from "../reels";
import { articles } from "../editorial";
import { Cinema } from "../cinema";
import { Introduction } from "../introduction";
import { Clients } from "../clients";
import {
  HOME_FAQS,
  ORG_ID,
  WEBSITE_ID,
  faqNode,
  organizationNode,
  videoObjectNode,
  websiteNode,
} from "../schema";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../site";
import { HERO_SHOWREEL_VIDEO } from "../video-catalog";

export const revalidate = 300;

export default async function Home() {
  const stories = await articles();
  return (
    <main>
      <Json
        data={{
          "@graph": [
            organizationNode(),
            websiteNode(),
            {
              "@type": "WebPage",
              "@id": `${SITE_URL}/#webpage`,
              url: SITE_URL,
              name: `${SITE_NAME} — Enterprise websites, custom AI and marketing in Nigeria`,
              description: SITE_DESCRIPTION,
              isPartOf: { "@id": WEBSITE_ID },
              about: { "@id": ORG_ID },
              inLanguage: "en",
            },
            videoObjectNode({
              name: HERO_SHOWREEL_VIDEO.title,
              description: HERO_SHOWREEL_VIDEO.description,
              contentUrl: HERO_SHOWREEL_VIDEO.content_loc,
              thumbnailUrl: HERO_SHOWREEL_VIDEO.thumbnail_loc,
              uploadDate: HERO_SHOWREEL_VIDEO.publication_date,
              pageUrl: "/",
            }),
            faqNode(HOME_FAQS),
          ],
        }}
      />
      <FilmHero />
      <Introduction />
      <Clients />
      <Showcase />
      <Cinema />
      <Approach />
      <Reasons />
      <Industries />
      <Trust />
      <section className="journal wrap" id="insights">
        <h2>
          <span>What we're thinking</span> <span>about next.</span>
        </h2>
        <p>
          Ideas, observations and practical perspectives on the technologies and
          creative decisions shaping modern business.
        </p>
        <div className="stories">
          {features.map((f) => {
            const post = stories.find((p) => p.slug === f.slug);
            return (
              post && (
                <a key={f.slug} href={"/blog/" + f.slug}>
                  <StoryImage src={reels[f.film]} time={f.time} />
                  <small>{f.category}</small>
                  <h3>
                    <span>{post.title}</span>
                  </h3>
                  <p>{post.intro}</p>
                  <strong>Read insight</strong>
                </a>
              )
            );
          })}
        </div>
        <a className="textLink" href="/blog">
          Explore all insights
        </a>
      </section>
      <Invitation />
    </main>
  );
}
