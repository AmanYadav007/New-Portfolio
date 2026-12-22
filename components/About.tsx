import Image from "next/image";
import { FiFileText, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { education, profile } from "@/data/content";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="border-t border-line py-24 md:py-32">
      <div className="container-x grid items-center gap-12 md:grid-cols-[0.7fr_1.3fr] md:gap-20">
        <Reveal className="mx-auto w-full max-w-xs md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line">
            <Image
              src="/images/me/aman-portrait.webp"
              alt="Portrait of Aman Yadav"
              fill
              sizes="(min-width: 768px) 30vw, 80vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">About</p>
            <h2 className="h2 mt-4">Hi, I&apos;m Aman.</h2>
            <div className="mt-6 space-y-4 text-lg text-muted">
              <p>
                I&apos;m a product engineer in Mumbai. I&apos;ve shipped production web code since 2020 and now
                work full-stack at a US startup, Spotter AI.
              </p>
              <p>
                On my own I built BwithU, a real-time AI companion, from the first line to live users. I believe
                every AI agent will get a face and a voice, and that people will talk to AI the way they talk to
                people. I want to help build that.
              </p>
              <p className="text-base">{education}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div id="contact" className="mt-12 scroll-mt-24">
              <h3 className="text-2xl font-bold tracking-tight">Let&apos;s talk.</h3>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 inline-block break-all text-xl font-semibold text-accent-soft underline decoration-line underline-offset-8 hover:decoration-accent-soft md:text-3xl"
              >
                {profile.email}
              </a>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
                  <FiLinkedin aria-hidden /> LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn">
                  <FiGithub aria-hidden /> GitHub
                </a>
                <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn">
                  <FiFileText aria-hidden /> Resume
                </a>
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <FiMail aria-hidden /> Email me
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
