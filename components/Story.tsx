import Image from "next/image";
import { drives, journey, story } from "@/data/content";
import { Reveal } from "./Reveal";

export function Story() {
  return (
    <section id="story" className="border-t border-line py-24 md:py-32">
      <div className="container-x grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <Reveal>
          <div className="mx-auto grid max-w-sm grid-cols-2 gap-3 md:sticky md:top-28 md:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line">
              <Image src="/images/me/aman-portrait.webp" alt="Portrait of Aman Yadav" fill sizes="(min-width: 768px) 20vw, 45vw" className="object-cover" />
            </div>
            <div className="relative mt-8 aspect-[4/5] overflow-hidden rounded-3xl border border-line">
              <Image src="/images/me/aman-arms-crossed.webp" alt="Aman Yadav with arms crossed" fill sizes="(min-width: 768px) 20vw, 45vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">About me</p>
            <h2 className="h2 mt-4">Hi, I&apos;m Aman. This is my story.</h2>
            <div className="mt-7 space-y-5 text-lg text-muted">
              {story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <ol className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3 text-sm">
              {journey.map((j, i) => (
                <li key={j.label} className="flex items-center gap-2">
                  <span className="rounded-full border border-line px-3 py-1.5">
                    <span className="font-semibold">{j.label}</span> <span className="text-muted">{j.period}</span>
                  </span>
                  {i < journey.length - 1 && <span aria-hidden className="text-accent">→</span>}
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="mt-12 grid gap-4">
            {drives.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06} className="h-full">
                <div className="card h-full p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-accent-soft">{d.title}</h3>
                  <p className="mt-2 text-muted">{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
