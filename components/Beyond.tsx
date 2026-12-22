import { beyondCode } from "@/data/content";
import { Reveal } from "./Reveal";

export function Beyond() {
  return (
    <section id="beyond" className="border-t border-line py-24 md:py-28">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Beyond code</p>
          <h2 className="h2 mt-4">Things I love.</h2>
        </Reveal>
        <ul className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {beyondCode.map((b, i) => (
            <li key={b.title}>
              <Reveal delay={(i % 3) * 0.05}>
                <h3 className="font-semibold">{b.title}</h3>
                <p className="mt-1 text-muted">{b.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
