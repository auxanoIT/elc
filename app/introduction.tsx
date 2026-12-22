import type { CSSProperties } from "react";
import "./introduction.css";

const phrases = [
  ["A", false],
  ["better experience", true],
  ["for your customers. A", false],
  ["smarter way of working", true],
  ["for your team. An idea that makes people stop, feel something and", false],
  ["take action.", true],
] as const;
const words = phrases.flatMap(([text, accent]) =>
  text.split(" ").map((word) => ({ word, accent })),
);

export function Introduction() {
  return (
    <section id="who-we-are" className="intro" aria-labelledby="intro-title">
      <h2 id="intro-title">What moves a business forward?</h2>
      <p className="statement">
        {words.map(({ word, accent }, index) => (
          <span
            key={index}
            className={accent ? "accent" : undefined}
            style={
              { "--start": (index / words.length) * 38 + "%" } as CSSProperties
            }
          >
            {word}
            {word === "A" || word === "An"
              ? "\u00a0"
              : index < words.length - 1
                ? " "
                : ""}
          </span>
        ))}
      </p>
      <div className="intro-story">
        <p>
          At Nobizara, we design the whole journey, from the campaign that
          catches someone’s eye to the website that answers their questions. We
          build custom AI tools that help your team follow up while the
          conversation is still fresh.
        </p>
        <a href="/about">Get to Know Us</a>
      </div>
    </section>
  );
}
