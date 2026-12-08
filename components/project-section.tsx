import Image from "next/image";
import type { ProjectSection } from "@/lib/projects";
import { MapComparison } from "./map-comparison";

export function StudySection({
  section,
  projectTitle,
}: {
  section: ProjectSection;
  projectTitle: string;
}) {
  switch (section.kind) {
    case "narrative":
      return (
        <section className="narrative min-[761px]:grid min-[761px]:grid-cols-[30%_1fr] min-[761px]:gap-[5%]">
          <h2>{section.heading}</h2>
          <div>
            {section.paragraphs.map(({ emphasis, text }) => (
              <p key={text}>
                {emphasis && (
                  <>
                    <strong>{emphasis}</strong>{" "}
                  </>
                )}
                {text}
              </p>
            ))}
          </div>
        </section>
      );
    case "compare":
      return <MapComparison />;
    case "image": {
      const file = `/assets/${section.image}`;
      return (
        <div className="study-art">
          <figure>
            <a
              href={file}
              target="_blank"
              rel="noopener"
              aria-label={`Open full image. ${section.alt}`}
            >
              <Image
                src={file}
                alt={section.alt}
                width={section.width}
                height={section.height}
              />
            </a>
            <figcaption>{section.caption}</figcaption>
          </figure>
        </div>
      );
    }
    case "prototype":
      return (
        <section className="prototype" id="prototype">
          <div className="demo-heading">
            <h2>Interactive prototype</h2>
            <a
              className="text-link"
              href="/controller.html"
              target="_blank"
              rel="noopener"
            >
              Open full screen
            </a>
          </div>
          <p className="guidance">
            Adjust the volume, open Calendar, then return Home. This demo uses
            sample data and runs entirely in your browser.
          </p>
          <div className="prototype-frame">
            <iframe
              src="/controller.html"
              title={`${projectTitle} interactive touch controller`}
              sandbox="allow-scripts"
            />
          </div>
        </section>
      );
  }
}
