import {
  Aperture,
  Orbit,
  PanelsTopLeft,
  ChartNoAxesCombined,
} from "lucide-react";
import { services, pillars, url } from "./data";
import { topic, Post } from "./editorial";
export { WorkFilter as Work } from "./work-filter";
export function CTA({ slug = "" }: { slug?: string }) {
  return (
    <a className="btn" href={"/contact" + (slug ? "?service=" + slug : "")}>
      Start a project
    </a>
  );
}
export function End({ slug = "" }: { slug?: string }) {
  return (
    <section className="end">
      <div className="wrap">
        <h2>What are you working on?</h2>
        <CTA slug={slug} />
      </div>
    </section>
  );
}
export function Directory() {
  return (
    <div className="directory">
      {pillars.map((p) => {
        const Icon = [Aperture, Orbit, PanelsTopLeft, ChartNoAxesCombined][p.i];
        return (
          <article key={p.slug}>
            <Icon size={36} />
            <h3>
              <a href={url(p)}>{p.name}</a>
            </h3>
            <p>{p.intro}</p>
            {services
              .filter((s) => s.i === p.i)
              .map((s) => (
                <a key={s.slug} className="row" href={url(s)}>
                  {s.name}
                </a>
              ))}
          </article>
        );
      })}
    </div>
  );
}
export function Reading({ items }: { items: Post[] }) {
  return (
    <>
      {items.map((p) => (
        <a className="row reading" href={"/blog/" + p.slug} key={p.slug}>
          <small>{topic(p).name}</small>
          {p.title}
        </a>
      ))}
    </>
  );
}
export function Json({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
