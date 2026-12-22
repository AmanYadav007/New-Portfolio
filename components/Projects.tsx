import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "@/data/content";
import { Reveal } from "./Reveal";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Work</p>
          <h2 className="h2 mt-4">Things I&apos;ve built.</h2>
        </Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => {
            const internal = p.href?.startsWith("/");
            return (
              <li key={p.title} className={p.featured ? "md:col-span-2" : ""}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <div className={`card flex h-full flex-col p-6 ${p.featured ? "md:p-8" : ""}`} style={p.featured ? { borderColor: "#3b2a5c" } : undefined}>
                    <p className="text-sm font-semibold text-accent-soft">{p.kind}</p>
                    <h3 className={`mt-2 font-semibold tracking-tight ${p.featured ? "text-3xl" : "text-xl"}`}>{p.title}</h3>
                    <p className="mt-3 text-muted">{p.text}</p>
                    {p.metrics && (
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {p.metrics.map((m) => (
                          <li key={m} className="rounded-full bg-surface-2 px-3 py-1.5 text-sm font-medium">{m}</li>
                        ))}
                      </ul>
                    )}
                    {p.links && (
                      <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
                        {p.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold hover:text-accent-soft">
                            {l.label} <FiArrowUpRight aria-hidden />
                          </a>
                        ))}
                      </div>
                    )}
                    {p.href && (
                      internal ? (
                        <Link href={p.href} className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold hover:text-accent-soft">
                          {p.cta} <FiArrowUpRight aria-hidden />
                        </Link>
                      ) : (
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold hover:text-accent-soft">
                          {p.cta} <FiArrowUpRight aria-hidden />
                        </a>
                      )
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
