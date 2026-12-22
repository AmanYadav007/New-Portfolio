import { experience } from "@/data/content";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="h2 mt-4">Shipping production web code since 2020.</h2>
        </Reveal>
        <ol className="mt-14 space-y-12 border-l border-line pl-6 md:pl-10">
          {experience.map((j, i) => (
            <li key={j.company} className="relative">
              <span
                aria-hidden
                className="absolute -left-[1.85rem] top-2 h-2.5 w-2.5 rounded-full bg-accent md:-left-[2.85rem]"
              />
              <Reveal delay={i * 0.04}>
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {j.company} <span className="font-normal text-muted">· {j.role}</span>
                  </h3>
                  <p className="text-sm text-muted">{j.period}</p>
                </div>
                {j.place && <p className="mt-1 text-sm text-muted">{j.place}</p>}
                {j.bullets.length > 0 && (
                  <ul className="mt-4 space-y-3 text-muted">
                    {j.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
