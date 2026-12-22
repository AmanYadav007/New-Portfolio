import type { Metadata } from "next";
import { FiDownload } from "react-icons/fi";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { bwithuHighlights, education, experience, otherProjects, profile, skills } from "@/data/content";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Aman Yadav, Product Engineer focused on real-time AI.",
};

export default function ResumePage() {
  return (
    <>
      <Nav />
      <main id="main" className="container-x max-w-3xl py-14 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{profile.name}</h1>
            <p className="mt-2 text-lg text-muted">{profile.title}</p>
            <p className="mt-1 text-sm text-muted">
              {profile.location} · {profile.relocation} ·{" "}
              <a className="underline underline-offset-4" href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          </div>
          <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-primary no-print">
            <FiDownload aria-hidden /> Download PDF
          </a>
        </div>

        <section className="mt-12">
          <h2 className="eyebrow">Summary</h2>
          <p className="mt-3 text-muted">
            Product engineer who built, alone, BwithU: an AI companion you video-call in the browser, live with real
            users. Shipping production web code since 2020, now full-stack at a US startup. AI-native every day: I set
            the approach, check the work and own what ships.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="eyebrow">Founder project</h2>
          <h3 className="mt-3 text-xl font-semibold">BwithU · Founder and sole engineer <span className="font-normal text-muted">· Jun 2025 – Present</span></h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            {bwithuHighlights.map((b) => <li key={b}>{b}</li>)}
            <li>595+ minutes of real calls. Reply time cut from 5.5 s to 3.8 s. Zero GPU for the face, about $22/month server.</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="eyebrow">Experience</h2>
          <div className="mt-3 space-y-7">
            {experience.map((j) => (
              <div key={j.company}>
                <h3 className="text-lg font-semibold">
                  {j.company} <span className="font-normal text-muted">· {j.role} · {j.period}</span>
                </h3>
                {j.bullets.length > 0 && (
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-muted">
                    {j.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="eyebrow">Other projects</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-muted">
            {otherProjects.map((p) => (
              <li key={p.title}><strong className="text-fg">{p.title}</strong> ({p.stat}): {p.text}</li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="eyebrow">Skills</h2>
          <dl className="mt-3 space-y-3 text-muted">
            {skills.map((g) => (
              <div key={g.group}>
                <dt className="inline font-semibold text-fg">{g.group}: </dt>
                <dd className="inline">{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10">
          <h2 className="eyebrow">Education</h2>
          <p className="mt-3 text-muted">{education}</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
