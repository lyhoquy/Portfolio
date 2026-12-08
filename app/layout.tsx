import type { Metadata, Viewport } from "next";
import { profile } from "@/lib/portfolio-data";
import { Contact } from "@/components/portfolio/contact";
import "./globals.css";

const title = `${profile.name} — ${profile.role} · UI/UX Design`;
const description =
  "Selected work by Hồ Quý Ly, a frontend developer in Da Nang, Vietnam. Explore touch controls, real-time navigation and game interfaces.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Hồ Quý Ly" },
  description,
  authors: [{ name: profile.name }],
  openGraph: { title, description, type: "website" },
};
export const viewport: Viewport = {
  themeColor: "#b7eaff",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <Contact />
      </body>
    </html>
  );
}
