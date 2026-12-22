import { About } from "@/components/About";
import { BwithU } from "@/components/BwithU";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { profile } from "@/data/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Product Engineer",
  url: "https://amanypolio.netlify.app/",
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin, profile.github, profile.site],
};

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <BwithU />
        <Experience />
        <Projects />
        <Skills />
        <About />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
