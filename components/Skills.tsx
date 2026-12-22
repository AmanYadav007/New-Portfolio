import { leadership, skills } from "@/data/content";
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
        <div className="mt-20">
          <Reveal>
            <h3 className="text-2xl font-bold tracking-tight md:text-3xl">Founder &amp; leadership</h3>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((l, i) => (
              <li key={l.title}>
                <Reveal delay={(i % 3) * 0.05} className="h-full">
                  <div className="card h-full p-5">
                    <h4 className="font-semibold tracking-tight text-accent-soft">{l.title}</h4>
                    <p className="mt-2 text-sm text-muted">{l.proof}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
