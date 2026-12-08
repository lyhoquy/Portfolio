import Image from "next/image";

export function ProfileSections() {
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
              I’m Ly, a frontend developer based in Da Nang, Vietnam, with a
              focus on UI/UX design.
            </p>
            <p>
              My work starts with a decision someone needs to make. On a map,
              that might be whether to change routes. In a card game, it might
              be whether a move is worth the cost.
            </p>
            <p>
              I sketch the interaction in Figma, then build it in code to check
              what stays visible, what changes and how the layout responds on a
              smaller screen.
            </p>
          </div>
          <dl className="profile">
            <div>
              <dt>Design</dt>
              <dd>
                Figma, Auto Layout, components, interaction design and
                prototyping
              </dd>
            </div>
            <div>
              <dt>Frontend</dt>
              <dd>
                React, Next.js, TypeScript, JavaScript, HTML, CSS and Tailwind
                CSS
              </dd>
            </div>
            <div>
              <dt>Education</dt>
              <dd>
                <strong>Information Technology</strong>
                <br />
                The University of Danang – University of Science and Technology
                <br />
                2022–2026
              </dd>
            </div>
            <div>
              <dt>English</dt>
              <dd>TOEIC Listening &amp; Reading · 890/990</dd>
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
        <article className="position">
          <div className="company">
            <h3>Frontend Development Intern</h3>
            <span>Nov 2025 – Mar 2026</span>
          </div>
          <p className="employer">NCC</p>
          <p>
            Designs needed to hold up across browsers and screen sizes. I built
            reusable React components, integrated APIs and worked with designers
            to resolve differences between the mockups and the running
            interface.
          </p>
          <p>
            I also reviewed code with the team and fixed layout and interaction
            issues as features evolved.
          </p>
        </article>
      </section>
    </>
  );
}
