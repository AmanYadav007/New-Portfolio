import Link from "next/link";
import { profile } from "@/data/content";

const links = [
  { href: "/#story", label: "About" },
  { href: "/#projects", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="no-print sticky top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-xl">
      <Link
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </Link>
      <div className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="text-[0.95rem] font-semibold tracking-tight">
          {profile.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-full px-3 py-2 text-sm text-muted transition-colors hover:text-fg"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/#contact" className="btn btn-primary ml-2 !min-h-10 !px-4 !text-sm md:hidden">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
