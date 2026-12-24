import Brief from "./form";
import "./contact.css";
import { Json } from "../../blocks";
import { ORG_ID, breadcrumbNode } from "../../schema";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, absUrl } from "../../site";

const contactDesc =
  "Tell Nobizara about your goals, timeline and the people you want to reach to receive a clear project scope and estimate.";

export const metadata = {
  title: "Start a project",
  description: contactDesc,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Start a project | ${SITE_NAME}`,
    description: contactDesc,
    url: "/contact",
    type: "website",
    images: [{ url: absUrl(DEFAULT_OG_IMAGE), width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Start a project | ${SITE_NAME}`,
    description: contactDesc,
    images: [absUrl(DEFAULT_OG_IMAGE)],
  },
};

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; industry?: string }>;
}) {
  const params = await searchParams;
  return (
    <main className="wrap pad grid contact">
      <Json
        data={{
          "@graph": [
            {
              "@type": "ContactPage",
              name: `Start a project | ${SITE_NAME}`,
              description: contactDesc,
              url: `${SITE_URL}/contact`,
              mainEntity: { "@id": ORG_ID },
            },
            breadcrumbNode([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ],
        }}
      />
      <div>
        <small className="tag">Project enquiry</small>
        <h1>
          Tell us what’s <em>next.</em>
        </h1>
        <p>
          Give us the rough idea. We’ll use it to plan the first conversation
          and identify the people your project needs.
        </p>
        <small>
          {process.env.OFFICE_ADDRESS || "Nigeria · West Africa Time"}
        </small>
      </div>
      <Brief
        industry={params.industry}
        initial={params.service || ""}
      />
    </main>
  );
}
