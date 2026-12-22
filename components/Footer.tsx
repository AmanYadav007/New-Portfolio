import Link from "next/link";
import { profile } from "@/data/content";

export function Footer() {
  return (
    <footer className="no-print border-t border-line py-10">
      <div className="container-x flex flex-col gap-2 text-sm text-muted md:flex-row md:justify-between">
        <p>© 2026 {profile.name}. {profile.location}.</p>
        <p>
          <Link href="/resume" className="hover:text-fg">Resume page</Link>
        </p>
      </div>
    </footer>
  );
}
