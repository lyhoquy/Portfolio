"use client";

import Image from "next/image";
import { useState } from "react";

const views = [
  {
    label: "Route guidance",
    src: "/assets/route.webp",
    width: 1343,
    height: 692,
    alt: "Map with a blue banner for the next turn, the route line and travel time.",
    caption:
      "The blue banner gives the next turn and the distance to it. The map and estimated arrival stay visible.",
  },
  {
    label: "Incident alert",
    src: "/assets/alert.webp",
    width: 1851,
    height: 953,
    alt: "Incident warning above the same map, with a dismiss action and the route still visible.",
    caption:
      "The red banner warns of an incident ahead. The driver can dismiss it without leaving the map.",
  },
];

export function MapComparison() {
  const [active, setActive] = useState(views[0]);
  return (
    <section className="compare">
      <h2>Two states, one map</h2>
      <div
        className="state-controls flex-wrap"
        role="group"
        aria-label="Map view"
      >
        {views.map((view) => (
          <button
            key={view.src}
            type="button"
            aria-pressed={active === view}
            onClick={() => setActive(view)}
          >
            {view.label}
          </button>
        ))}
      </div>
      <figure>
        <a
          href={active.src}
          target="_blank"
          rel="noopener"
          aria-label="Open the full map screenshot"
        >
          <Image
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
          />
        </a>
        <figcaption aria-live="polite">
          {active.caption} Original interface in Vietnamese.
        </figcaption>
      </figure>
    </section>
  );
}
