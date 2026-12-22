import { skills } from "@/data/content";
import { Reveal } from "./Reveal";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="h2 mt-4">AI-native. I set the approach, check the work and own what ships.</h2>
        </Reveal>
        <dl className="mt-14 grid gap-10 md:grid-cols-2">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.05}>
              <dt className="text-lg font-semibold tracking-tight">{g.group}</dt>
              <dd className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className="rounded-full border border-line px-3 py-1.5 text-sm text-muted">
                    {it}
                  </span>
                ))}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
