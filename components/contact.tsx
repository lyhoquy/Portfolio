import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/profile";
import { EmailBox } from "./email-box";

export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="connect">
          <div>
            <h2>
              Get in touch
              <Image src="/assets/spark.svg" alt="" width={40} height={40} />
            </h2>
            <p>
              For frontend opportunities, please email me or connect on{" "}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              .
            </p>
          </div>
          <EmailBox email={profile.email} />
        </div>
        <div className="base">
          <Link href="/#home" className="brand">
            <Image src="/assets/cat.svg" width={34} height={30} alt="" />
            {profile.brand} · {profile.name}
          </Link>
          <div>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            {profile.resume && (
              <a href={profile.resume} download>
                Download CV
              </a>
            )}
            <a href="#top">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
