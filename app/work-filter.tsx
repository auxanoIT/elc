"use client";

import { useMemo, useState } from "react";
import { pillars, services } from "./data";
import { projects, type Project } from "./editorial";
import "./work-filter.css";

const crossPillarTags: Record<string, number[]> = {
  // Artificial Intelligence (index 1)
  lovi: [1],
  "auren-ai-spot": [1],
  "studio-ai-trio": [1],
  // Marketing & Growth (index 3)
  ist: [3],
  itshop: [3],
  "ist-solar-video": [3],
  sola: [3],
  aero: [3],
  "sevora-serum": [3],
};

function getProjectPillars(project: Project): number[] {
  const primary = services.find((s) => s.slug === project.service)?.i;
  const extras = crossPillarTags[project.slug] || [];
  const all = new Set<number>(extras);
  if (typeof primary === "number") all.add(primary);
  return [...all];
}

export function WorkFilter() {
  const [active, setActive] = useState<string>("all");

  const tagged = useMemo(
    () =>
      projects.map((project) => ({
        project,
        pillarIndices: getProjectPillars(project),
      })),
    [],
  );

  const filterButtons = useMemo(
    () => [
      { key: "all", label: "All" },
      ...pillars.map((pillar) => ({
        key: pillar.slug,
        label: pillar.name,
      })),
    ],
    [],
  );

  const visibleProjects = useMemo(() => {
    if (active === "all") return projects;
    const match = pillars.find((p) => p.slug === active);
    if (!match) return projects;
    return tagged
      .filter((item) => item.pillarIndices.includes(match.i))
      .map((item) => item.project);
  }, [active, tagged]);

  return (
    <div className="workBrowser">
      <div
        className="workFilters"
        role="group"
        aria-label="Filter case studies by service pillar"
      >
        {filterButtons.map((btn) => {
          const isActive = active === btn.key;
          return (
            <button
              key={btn.key}
              type="button"
              className="workFilterBtn"
              aria-pressed={isActive}
              onClick={() => setActive(btn.key)}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      <div className="grid workGrid" key={active}>
        {visibleProjects.map((p) => (
          <a className="project" key={p.slug} href={"/work/" + p.slug}>
            <div>
              <img loading="lazy" decoding="async" src={p.image} alt={p.name} />
            </div>
            <h3>{p.name}</h3>
            <small>Case study · {p.credit}</small>
          </a>
        ))}
      </div>
    </div>
  );
}
