import Image from "next/image";
import { profile } from "@/lib/profile";

export function ProfileSections() {
  const {
    name,
    role,
    location,
    about,
    skills,
    education,
    english,
    experience,
  } = profile;
  return (
    <>
      <section id="about" className="about" aria-labelledby="about-title">
        <div className="wrap about-grid">
          <div>
            <h2 id="about-title">
              <Image src="/assets/cat.svg" alt="" width={44} height={39} />
              About me
            </h2>
            <p className="lead">
              I’m {name}, a {role.toLowerCase()} based in {location}.
            </p>
            {about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="profile">
            {Object.entries(skills).map(([group, tools]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
            <div>
              <dt>Education</dt>
              <dd>
                <strong>{education.subject}</strong>
                <br />
                {education.school}
                <br />
                {education.dates}
              </dd>
            </div>
            <div>
              <dt>English</dt>
              <dd>{english}</dd>
            </div>
          </dl>
        </div>
      </section>
      <section
        id="experience"
        className="wrap experience"
        aria-labelledby="experience-title"
      >
        <h2 id="experience-title">Experience</h2>
        <div className="grid gap-10">
          {experience.map(({ position, company, dates, paragraphs }) => (
            <article key={company + dates} className="position">
              <div className="company">
                <h3>{position}</h3>
                <span>{dates}</span>
              </div>
              <p className="employer">{company}</p>
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
