import { profile } from "@/lib/profile";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { ProfileSections } from "@/components/profile-sections";

export default function Home() {
  return (
    <div className="landing">
      <Header name={profile.name} brand={profile.brand} home />
      <main id="main">
        <Hero />
        <Projects />
        <ProfileSections />
      </main>
    </div>
  );
}
