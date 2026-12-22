import type { Metadata } from "next";
import Link from "next/link";
import { BwithUCase } from "@/components/BwithUCase";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "BwithU case study",
  description:
    "How I built BwithU alone: an AI companion you video-call in the browser, with the face drawn on the user's device.",
};

export default function BwithUPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <div className="container-x pt-10">
          <Link href="/#projects" className="text-sm text-muted hover:text-fg">
            ← Back to work
          </Link>
        </div>
        <BwithUCase />
      </main>
      <Footer />
    </>
  );
}
