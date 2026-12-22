import { FiFileText, FiGithub, FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "@/data/content";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="h2 mt-4">Let&apos;s talk.</h2>
          <dl className="mt-6 space-y-5">
            {[
              { label: "Personal", email: profile.email },
              { label: "BwithU", email: profile.bwithuEmail },
            ].map((e) => (
              <div key={e.email}>
                <dt className="text-sm text-muted">{e.label}</dt>
                <dd>
                  <a
                    href={`mailto:${e.email}`}
                    className="break-all text-xl font-semibold text-accent-soft underline decoration-line underline-offset-8 hover:decoration-accent-soft md:text-3xl"
                  >
                    {e.email}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn"><FiLinkedin aria-hidden /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn"><FiGithub aria-hidden /> GitHub</a>
            <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="btn"><FiInstagram aria-hidden /> Instagram</a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn"><FiFileText aria-hidden /> Resume</a>
            <a href={`mailto:${profile.email}`} className="btn btn-primary"><FiMail aria-hidden /> Email me</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
