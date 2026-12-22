import { FiArrowUpRight } from "react-icons/fi";
import { otherProjects } from "@/data/content";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Other projects</p>
          <h2 className="h2 mt-4">Small tools people actually use.</h2>
        </Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {otherProjects.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="card flex h-full flex-col p-6">
                  <p className="text-sm font-semibold text-accent-soft">{p.stat}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{p.title}</h3>
                  <p className="mt-3 text-muted">{p.text}</p>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold hover:text-accent-soft"
                    >
                      {p.cta} <FiArrowUpRight aria-hidden />
                    </a>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
