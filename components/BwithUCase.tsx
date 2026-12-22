import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { bwithuHighlights, decisions, howItWorks, profile, stats } from "@/data/content";
import { Reveal } from "./Reveal";

export function BwithUCase() {
  return (
    <section id="bwithu" className="py-16 md:py-24">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Founder project</p>
          <h2 className="h2 mt-4 max-w-3xl">BwithU: an AI companion you video-call in the browser.</h2>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            Pick a companion, tap call and talk face to face: a live 3D face and a real voice, in English,
            Hindi/Hinglish or Spanish. No app and no sign-up. I built and run it alone, and it is live with real users.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            <span className="rounded-full border border-line px-3 py-1 text-muted">NVIDIA Inception member</span>
            <span className="rounded-full border border-line px-3 py-1 text-muted">AWS Activate, $10,000</span>
            <span className="rounded-full border border-line px-3 py-1 text-muted">Cartesia Startups Grant</span>
            <span className="rounded-full border border-line px-3 py-1 text-muted">Launching on Product Hunt, 13 Jan 2027</span>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.app} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Try the app <FiArrowUpRight aria-hidden />
            </a>
            <a href={profile.site} target="_blank" rel="noopener noreferrer" className="btn">
              bwithu.live <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </Reveal>

        <Reveal className="mt-14">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="card overflow-hidden">
              <Image
                src="/images/bwithu/site-home.webp"
                alt="The BwithU website home page"
                width={1270}
                height={760}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="card overflow-hidden">
              <Image
                src="/images/bwithu/app-picker.webp"
                alt="The BwithU app: choose who to talk to, with a call button"
                width={1270}
                height={760}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <li key={s.label}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="card h-full p-6">
                  <p className="text-3xl font-bold tracking-tight md:text-[2rem]">{s.value}</p>
                  <p className="mt-2 text-sm font-semibold text-accent-soft">{s.label}</p>
                  <p className="mt-2 text-sm text-muted">{s.note}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-24">
          <Reveal>
            <h3 className="text-2xl font-bold tracking-tight md:text-3xl">How a call works</h3>
          </Reveal>
          <ol className="mt-8 grid gap-4 md:grid-cols-5">
            {howItWorks.map((h, i) => (
              <li key={h.step}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full border-t border-line pt-4">
                    <p className="text-sm font-semibold text-accent-soft">
                      {String(i + 1).padStart(2, "0")} · {h.step}
                    </p>
                    <p className="mt-2 text-sm text-muted">{h.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-24">
          <Reveal>
            <h3 className="text-2xl font-bold tracking-tight md:text-3xl">Decisions and trade-offs</h3>
          </Reveal>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {decisions.map((d, i) => (
              <li key={d.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="card h-full p-6">
                    <h4 className="text-lg font-semibold tracking-tight">{d.title}</h4>
                    <p className="mt-3 text-muted">{d.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-16">
          <ul className="grid gap-x-12 gap-y-4 md:grid-cols-2">
            {bwithuHighlights.map((b) => (
              <li key={b} className="flex gap-3 text-muted">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
