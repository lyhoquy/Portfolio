import { existsSync } from "node:fs";
import { join } from "node:path";

const resume = "/Ly-Ho-Resume.pdf";

export const profile = {
  name: "Ly Ho",
  brand: "Kiandas",
  role: "Frontend Developer",
  location: "Da Nang, Vietnam",
  email: "hoquyly.dev@gmail.com",
  github: "https://github.com/lyhoquy",
  linkedin: "https://www.linkedin.com/in/hoquylyka/",
  resume: existsSync(join(process.cwd(), "public", resume)) ? resume : null,
  intro:
    "I build interfaces that help people follow a route, control a device or plan their next move.",
  about: [
    "My work starts with a decision someone needs to make. On a map, that might be whether to change routes. In a card game, it might be whether a move is worth the cost.",
    "I sketch the interaction in Figma, then build it in code to check what stays visible, what changes and how the layout responds on a smaller screen.",
  ],
  skills: {
    Frontend:
      "React, Next.js, TypeScript, JavaScript, HTML, CSS and Tailwind CSS",
    Design:
      "Figma, Auto Layout, components, interaction design and prototyping",
  },
  education: {
    subject: "Information Technology",
    school: "The University of Danang – University of Science and Technology",
    dates: "2022–2026",
  },
  english: "TOEIC Listening & Reading · 890/990",
  experience: [
    {
      position: "Frontend Development Intern",
      company: "NCC",
      dates: "Nov 2025 – Mar 2026",
      paragraphs: [
        "Designs needed to hold up across browsers and screen sizes. I built reusable React components, integrated APIs and worked with designers to resolve differences between the mockups and the running interface.",
        "I also reviewed code with the team and fixed layout and interaction issues as features evolved.",
      ],
    },
  ],
};
