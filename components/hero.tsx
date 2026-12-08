import Image from "next/image";
import { profile } from "@/lib/profile";
import { Icon } from "./icon";
import { LocalTime } from "./local-time";

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="name">
      <div className="world" aria-hidden="true">
        <Image
          src="/assets/danang.webp"
          alt=""
          width={1983}
          height={793}
          preload
          unoptimized
        />
      </div>
      <div className="wrap intro">
        <h1 id="name">
          {profile.name}
          <Image
            className="spark"
            src="/assets/spark.svg"
            alt=""
            width={50}
            height={48}
            loading="eager"
          />
        </h1>
        <p className="role">{profile.role}</p>
        <p className="intro-copy">{profile.intro}</p>
        <div className="actions">
          <a className="btn main" href="#projects">
            <Icon name="grid" />
            View Projects
          </a>
          {profile.resume ? (
            <a
              className="btn resume"
              href={profile.resume}
              target="_blank"
              rel="noopener"
            >
              <Icon name="download" />
              View Resume
            </a>
          ) : (
            <a className="btn resume" href="#experience">
              View Experience
            </a>
          )}
          <div className="social">
            <a
              aria-label="GitHub"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" />
            </a>
            <a
              aria-label="LinkedIn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="linkedin" />
            </a>
          </div>
        </div>
      </div>
      <div className="time">
        <Icon name="pin" />
        <span>{profile.location}</span>
        <span className="separator" />
        <LocalTime />
      </div>
    </section>
  );
}
