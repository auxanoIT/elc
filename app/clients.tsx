"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import "./clients.css";

const clients = [
  ["service-centre", "Service Centre", 384, 128],
  ["globe", "Client logo with a globe and three curved lines", 128, 128],
  ["itshop", "ITShop", 749, 194],
  ["ideal-solutions", "Ideal Solutions", 640, 131],
  ["auxano", "Auxano Solutions Technology Limited", 256, 96],
  ["energychain", "EnergyChain", 132, 116],
  ["noahsark", "Noahsark Farmfoods Limited", 600, 155],
] as const;

export function Clients() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="clients wrap" aria-labelledby="client-title">
      <h2 id="client-title">
        Trusted by businesses moving forward<span>.</span>
      </h2>
      <div className="client-strip" data-paused={paused}>
        <div
          className="client-window"
          tabIndex={0}
          role="group"
          aria-label="Client logos"
          onScroll={({ currentTarget: viewport }) => {
            const track = viewport.firstElementChild;
            if (!track || track.lastElementChild?.clientWidth === 0) return;
            const cycle = track.getBoundingClientRect().width / 3;
            if (cycle && viewport.scrollLeft >= cycle)
              viewport.scrollLeft %= cycle;
          }}
        >
          <div className="client-track">
            {[0, 1, 2].map((copy) => (
              <ul key={copy} aria-hidden={copy !== 0}>
                {clients.map(([id, name, width, height]) => (
                  <li key={id}>
                    <img
                      className={id}
                      src={`/clients/${id}.png`}
                      alt={copy ? "" : name}
                      width={width}
                      height={height}
                      loading="lazy"
                      decoding="async"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-label={paused ? "Play client logos" : "Pause client logos"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </section>
  );
}
