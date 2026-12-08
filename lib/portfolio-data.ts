export const profile = {
  name: "Hồ Quý Ly",
  brand: "Kiandas",
  role: "Frontend Developer",
  email: "hoquyly.dev@gmail.com",
  github: "https://github.com/lyhoquy",
  linkedin: "https://www.linkedin.com/in/hoquylyka/",
  resume: "/Ho-Quy-Ly-CV-EN.pdf",
};

export type ProjectSection =
  | {
      kind: "narrative";
      heading: string;
      paragraphs: { emphasis?: string; text: string }[];
    }
  | {
      kind: "image";
      image: string;
      width: number;
      height: number;
      alt: string;
      caption: string;
    }
  | { kind: "compare" | "prototype" };

export type Project = {
  slug: string;
  title: string;
  headline: string;
  lead: string;
  metadata: Record<string, string>;
  sections: ProjectSection[];
  source?: string;
};

export type FeaturedProject = Project & {
  preview: "tablet" | "traffic" | "after";
  discipline: string;
  description: string;
};

export const selectedWork: FeaturedProject[] = [
  {
    slug: "ban-may",
    title: "Bàn Máy",
    preview: "tablet",
    discipline: "UI/UX design & frontend",
    description:
      "A spare iPad becomes a touch controller for Windows, keeping volume and shortcuts within reach.",
    headline: "Turning an old iPad into a Windows controller",
    lead: "Changing the volume or checking the next meeting meant leaving the window I was working in. An unused iPad gave those tasks a screen of their own.",
    metadata: {
      "My role": "UI/UX design and frontend",
      Project: "Personal prototype · 2026",
      Tools: "HTML, CSS, JavaScript, Python",
    },
    sections: [
      {
        kind: "narrative",
        heading: "The constraint",
        paragraphs: [
          {
            text: "The iPad runs iOS 9.3.5. The interface had to work in its version of Safari, fit a landscape display and respond to touch without relying on hover. A dense grid of identical shortcuts would also leave little space for checking what was playing or adjusting the volume.",
          },
          {
            text: "I separated actions people repeat from information they occasionally check. That distinction determined which controls stayed on the home screen.",
          },
        ],
      },
      {
        kind: "prototype",
      },
      {
        kind: "narrative",
        heading: "Design decisions",
        paragraphs: [
          {
            emphasis: "Keep frequent actions one tap away.",
            text: "The home screen pairs an app launcher with a dedicated volume panel. The current level, mute state and controls share the same space, so the result of a tap appears next to the action.",
          },
          {
            emphasis: "Give details their own screen.",
            text: "A calendar tile shows the next appointment. Opening it reveals the day’s schedule. The same pattern applies to media, system readings and notifications, with a consistent Home control for the return trip.",
          },
        ],
      },
      {
        kind: "narrative",
        heading: "Implementation",
        paragraphs: [
          {
            text: "The Windows side uses a Python bridge on the local network. The iPad displays an HTML, CSS and JavaScript interface in Safari. This keeps Windows-specific operations on the PC and lets the tablet handle presentation and touch input.",
          },
        ],
      },
      {
        kind: "narrative",
        heading: "What to test next",
        paragraphs: [
          {
            text: "The prototype demonstrates the control layout and navigation. On the original iPad, I would check whether the PC and tablet still show the same volume after reconnecting, and whether the most-used controls remain easy to reach in landscape mode.",
          },
        ],
      },
    ],
  },
  {
    slug: "traffic-navigation-dashboard",
    title: "Traffic Navigation",
    preview: "traffic",
    discipline: "Frontend development",
    description:
      "A live map gives an incident priority over turn instructions while keeping the route in view.",
    headline: "Making room for an alert on a live map",
    lead: "A driver following a route needs to notice an incident without losing track of their position. I built a map interface that changes which instruction takes priority while the route stays visible.",
    metadata: {
      "My role": "Frontend development",
      Project: "Graduation project · 2026",
      Tools: "React, Mapbox GL JS, Zustand, WebSocket, OSRM",
    },
    sections: [
      {
        kind: "narrative",
        heading: "The problem",
        paragraphs: [
          {
            text: "Turn guidance and incident alerts both compete for attention. Covering the map with a dialog would hide the road and the driver’s position just when that context matters.",
          },
          {
            text: "My contribution to the larger navigation system was the React interface for map rendering, live updates and rerouting.",
          },
        ],
      },
      {
        kind: "compare",
      },
      {
        kind: "narrative",
        heading: "Design decision",
        paragraphs: [
          {
            text: "I used one area at the top of the map for the most urgent message. During navigation, it shows the next maneuver. When an incident appears, the banner changes to a warning with a dismiss action. The path, vehicle marker and trip summary keep their positions.",
          },
          {
            text: "Sharing the same space has a trade-off. The warning temporarily replaces the turn instruction. A useful next test would be to trigger an alert just before a turn and check whether drivers can recover the instruction in time.",
          },
        ],
      },
      {
        kind: "narrative",
        heading: "Frontend implementation",
        paragraphs: [
          {
            text: "I rendered the map with Mapbox GL JS in React. WebSocket messages supplied vehicle positions and incident updates. Zustand kept the active route, alerts and vehicle state available to the map and its controls.",
          },
          {
            text: "For rerouting, I connected the interface to OSRM so an alternative path could be requested when conditions changed.",
          },
        ],
      },
      {
        kind: "narrative",
        heading: "What the build demonstrates",
        paragraphs: [
          {
            text: "Simulated GPS updates let me check the transition between route guidance and the incident state. The screenshots document that behavior in the graduation project. Further testing would be needed to assess how quickly drivers respond on the road.",
          },
        ],
      },
    ],
    source: "https://github.com/lyhoquy/DATN",
  },
  {
    slug: "afterhours",
    title: "Afterhours",
    preview: "after",
    discipline: "Interaction design & game UI",
    description:
      "A card inspection panel lets players compare a move with the board before committing to it.",
    headline: "Reading a card without losing sight of the board",
    lead: "A player needs to compare a card with its target, the resources left in hand and the opposing position. I explored how to keep all three visible during a turn.",
    metadata: {
      "My role": "Interaction and UI design",
      Project: "Card game prototype · 2026",
      Focus: "Card inspection, board layout, turn feedback",
    },
    sections: [
      {
        kind: "narrative",
        heading: "The problem",
        paragraphs: [
          {
            text: "In Afterhours, a turn-based card game set in Vesper City, the value of a card depends on where it can be played. A full-screen card preview would interrupt the comparison between the card, the available lanes and the opponent.",
          },
        ],
      },
      {
        kind: "image",
        image: "game.webp",
        alt: "Neon Stray selected in the hand, with a highlighted lane and an inspection panel on the right.",
        caption:
          "The selected card, available resources and target lane remain visible together. Select the image to inspect the full playtest screen.",
        width: 1280,
        height: 720,
      },
      {
        kind: "narrative",
        heading: "The inspection panel",
        paragraphs: [
          {
            text: "I reserved the right side of the screen for the selected card. Cost, attack and health sit together above the ability description. The hand stays along the bottom, and a highlight marks the active lane.",
          },
          {
            text: "This layout gives up some room for the board. In return, the player can check the cost of a move against their remaining Heat without closing a preview.",
          },
        ],
      },
      {
        kind: "image",
        image: "backstreet.webp",
        alt: "The Backstreet 00 prototype with opposing districts, named locations and cards in hand.",
        caption:
          "Backstreet 00 explores how the same decision changes when each location has its own resources and occupants.",
        width: 1536,
        height: 960,
      },
      {
        kind: "narrative",
        heading: "A second layout",
        paragraphs: [
          {
            text: "In the Backstreet 00 prototype, I grouped the board by neighborhood. Each block shows its landmark, resources and occupant. A short instruction above the board names the current action, while the hand remains in a separate row.",
          },
          {
            text: "The trade-off is density. More information is available per location, but the smaller labels have to compete with the card text.",
          },
        ],
      },
      {
        kind: "narrative",
        heading: "What to test next",
        paragraphs: [
          {
            text: "I would ask first-time players to select Neon Stray, identify a legal destination and explain the cost before confirming. Where they hesitate would help distinguish a confusing rule from a missing visual cue.",
          },
        ],
      },
    ],
  },
];

// Existing portfolio URLs remain available without changing the curated homepage.
const archive: Project[] = [
  {
    slug: "vietnamese-food-recognition",
    title: "Vietnamese Food Recognition & Travel Guide",
    headline: "From a dish to its recipe and region",
    lead: "Recognizing an unfamiliar dish is only the first step. A visitor may also want to know how it is made and where to find it.",
    metadata: {
      "My role": "Web and edge-device development",
      Project: "Project · 2025",
      Tools: "Python, Flask, TensorFlow, Leaflet, Raspberry Pi",
    },
    source: "https://github.com/lyhoquy/PBL5",
    sections: [
      {
        kind: "narrative",
        heading: "The approach",
        paragraphs: [
          {
            text: "I worked on the web interface and the recognition system. The project brings food identification, recipe lookup and related travel destinations into one experience.",
          },
        ],
      },
    ],
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    headline: "Showing how an interface works",
    lead: "A screenshot can show how a page looks. It leaves out what happens when someone taps a control or a new alert arrives.",
    metadata: {
      "My role": "Design and frontend",
      Project: "Personal project · 2026",
      Tools: "Next.js, React, TypeScript, Tailwind CSS",
    },
    source: "https://github.com/lyhoquy/Portfolio",
    sections: [
      {
        kind: "narrative",
        heading: "The approach",
        paragraphs: [
          {
            text: "I paired the written case studies with a working dashboard prototype, a map comparison and game screens with captions. Each example puts the interaction next to the reasoning behind it.",
          },
        ],
      },
    ],
  },
];

export const projects: Project[] = [...selectedWork, ...archive];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
