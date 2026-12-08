import Image from "next/image";
import Link from "next/link";
import { selectedWork, type FeaturedProject } from "@/lib/portfolio-data";

function Preview({ type }: { type: FeaturedProject["preview"] }) {
  switch (type) {
    case "tablet":
      return (
        <iframe
          title="Bàn Máy dashboard preview"
          tabIndex={-1}
          aria-hidden="true"
          src="/controller.html"
          sandbox="allow-scripts"
          loading="lazy"
          inert
        />
      );
    case "traffic":
      return (
        <span className="screen">
          <span className="windowbar">
            <i />
            <i />
            <i />
          </span>
          <Image src="/assets/route.webp" alt="" width={1343} height={692} />
        </span>
      );
    case "after":
      return (
        <Image src="/assets/afterhours.webp" alt="" width={1550} height={646} />
      );
  }
}

export function Projects() {
  return (
    <section className="wrap work" id="projects" aria-labelledby="work-title">
      <h2 id="work-title">
        <Image src="/assets/folder.svg" alt="" width={44} height={39} />
        Selected work
      </h2>
      <div className="projects grid grid-cols-1 min-[761px]:grid-cols-3">
        {selectedWork.map((project) => (
          <article key={project.slug} className="project">
            <Link
              className="project-link"
              href={`/projects/${project.slug}/`}
              aria-label={`View the ${project.title} case study`}
            >
              <div className={`media ${project.preview}`}>
                <Preview type={project.preview} />
              </div>
              <p className="discipline">{project.discipline}</p>
              <h3>{project.title}</h3>
              <p className="synopsis">{project.description}</p>
              <span className="read">View case study</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
