import Link from "next/link";
import { profile } from "@/data/content";

export function Footer() {
  return (
    <footer className="no-print border-t border-line py-10">
      <div className="container-x flex flex-col gap-2 text-sm text-muted md:flex-row md:justify-between">
        <p>© 2026 {profile.name}. {profile.location}.</p>
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">GitHub</a>
          <a href={profile.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-fg">Instagram</a>
          <Link href="/resume" className="hover:text-fg">Resume page</Link>
        </p>
      </div>
    </footer>
  );
}
