import { Header } from "@/components/portfolio/mobile-nav";
import { Hero } from "@/components/portfolio/hero";
import { Projects } from "@/components/portfolio/projects";
import { ProfileSections } from "@/components/portfolio/profile-sections";

export default function Home() {
  return (
    <div className="landing">
      <Header home />
      <main id="main">
        <Hero />
        <Projects />
        <ProfileSections />
      </main>
    </div>
  );
}
