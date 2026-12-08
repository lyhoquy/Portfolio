import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profile } from "@/lib/profile";
import { Header } from "@/components/header";
import { StudySection } from "@/components/project-section";
import { getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return {
    title: project.title,
    description: project.lead,
    openGraph: {
      title: project.headline,
      description: project.lead,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="study">
      <Header name={profile.name} brand={profile.brand} />
      <main id="main">
        <article className="wrap study-article">
          <div className="crumb">
            <Link href="/#projects">Selected work</Link>
            <span aria-hidden="true">/</span>
            {project.title}
          </div>
          <div className="study-intro">
            <h1>{project.headline}</h1>
            <p>{project.lead}</p>
          </div>
          <dl className="metadata gap-6 min-[761px]:grid min-[761px]:grid-cols-[1fr_1fr_1.4fr]">
            {Object.entries(project.metadata).map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {project.sections.map((section) => (
            <StudySection
              key={
                section.kind === "narrative"
                  ? section.heading
                  : section.kind === "image"
                    ? section.image
                    : section.kind
              }
              section={section}
              projectTitle={project.title}
            />
          ))}
          {project.source && (
            <a
              className="text-link mb-12"
              href={project.source}
              target="_blank"
              rel="noopener noreferrer"
            >
              View source on GitHub
            </a>
          )}
          <nav className="study-nav" aria-label="Case studies">
            <Link className="text-link" href="/#projects">
              All work
            </Link>
            <Link href={`/projects/${next.slug}/`}>
              <span>Next case study</span>
              <strong>{next.title}</strong>
            </Link>
          </nav>
        </article>
      </main>
    </div>
  );
}
