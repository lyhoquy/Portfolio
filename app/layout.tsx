import type { Metadata, Viewport } from "next";
import { profile } from "@/lib/profile";
import { Contact } from "@/components/contact";
import "./globals.css";

const title = `${profile.name} — ${profile.role}`;
const description = `Selected work by ${profile.name}, a ${profile.role.toLowerCase()} in ${profile.location}. Explore touch controls, real-time navigation and game interfaces.`;

export const metadata: Metadata = {
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  icons: { icon: "/assets/cat.svg" },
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
