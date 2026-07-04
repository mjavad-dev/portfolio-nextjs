import { Bio } from "@/components/Bio";
import { Certifications } from "@/components/Certifications";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Links } from "@/components/Links";
import { SiteMeta } from "@/components/SiteMeta";
import { Skills } from "@/components/Skills";
import { StatusBar } from "@/components/StatusBar";
import { Tabs } from "@/components/Tabs";
import { Terminal } from "@/components/Terminal";
import { person, site } from "@/content/resume";

export default function HomePage() {
  // structured-data JSON-LD for SEO/rich results
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.fullName,
    jobTitle: person.descriptor,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressCountry: "IR",
    },
    url: `https://${site.domain}`,
    email: "mjrezaei.contact@gmail.com",
    telephone: "+989120651233",
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="mx-auto w-full px-5 sm:px-8 lg:px-12 max-w-[680px] lg:max-w-[820px] xl:max-w-[920px]">
        <StatusBar />
        <SiteMeta />
        <Hero />
        <Tabs />

        <section id="about" aria-label="about" className="scroll-mt-24">
          <Bio />
          <Terminal />
          <Links />
        </section>

        <section
          id="experience"
          aria-label="experience"
          className="scroll-mt-24"
        >
          <Experience />
        </section>

        <section id="skills" aria-label="skills" className="scroll-mt-24">
          <Skills />
        </section>

        <section id="certs" aria-label="certifications" className="scroll-mt-24">
          <Certifications />
        </section>

        <Footer />
      </main>
    </>
  );
}
