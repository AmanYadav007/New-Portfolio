import Image from "next/image";
import { FiArrowUpRight, FiFileText, FiGithub, FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "@/data/content";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[32rem] w-[32rem] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(closest-side, #9b4dff, transparent)" }}
      />
      <div className="container-x relative grid items-center gap-12 pb-20 pt-14 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:pb-32 md:pt-24">
        <div>
          <Reveal>
            <p className="eyebrow">{profile.title}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-[clamp(3.25rem,9vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
              {profile.name}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              {profile.tagline}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-sm text-muted">
              {profile.location} · {profile.relocation}
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={profile.site} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Try BwithU <FiArrowUpRight aria-hidden />
              </a>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn">
                <FiFileText aria-hidden /> Resume
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
                <FiLinkedin aria-hidden /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn">
                <FiGithub aria-hidden /> GitHub
              </a>
              <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="btn">
                <FiInstagram aria-hidden /> Instagram
              </a>
              <a href={`mailto:${profile.email}`} className="btn">
                <FiMail aria-hidden /> Email
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line">
            <Image
              src="/images/me/aman-working.webp"
              alt="Aman Yadav working on his laptop in a café"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
