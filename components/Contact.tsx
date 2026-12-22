import { FiFileText, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "@/data/content";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="h2 mt-4">Let&apos;s talk.</h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block break-all text-2xl font-semibold text-accent-soft underline decoration-line underline-offset-8 hover:decoration-accent-soft md:text-4xl"
          >
            {profile.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn"><FiLinkedin aria-hidden /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn"><FiGithub aria-hidden /> GitHub</a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn"><FiFileText aria-hidden /> Resume</a>
            <a href={`mailto:${profile.email}`} className="btn btn-primary"><FiMail aria-hidden /> Email me</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
