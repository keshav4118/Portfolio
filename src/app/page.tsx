import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Impact from "@/components/Impact";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Flagship from "@/components/Flagship";
import Expansion from "@/components/Expansion";
import MoreSystems from "@/components/MoreSystems";
import Articles from "@/components/Articles";
import Testimonials from "@/components/Testimonials";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StoryProvider from "@/components/story/StoryProvider";
import { DepthProvider } from "@/components/depth/DepthContext";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { profile, certifications, education } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  url: "https://keshavsharma.vercel.app",
  sameAs: [profile.linkedin, profile.github],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gurgaon",
    addressCountry: "IN",
  },
  worksFor: {
    "@type": "Organization",
    name: "BancApp Automation Pvt Ltd",
  },
  alumniOf: education.map((e) => ({
    "@type": "EducationalOrganization",
    name: e.school,
  })),
  hasCredential: certifications.map((c) => ({
    "@type": "EducationalOccupationalCredential",
    name: c.title,
    credentialCategory: "certificate",
    recognizedBy: { "@type": "Organization", name: "IBM" },
    identifier: c.credentialId,
  })),
  knowsAbout: [
    "Python",
    "Django",
    "FastAPI",
    "Celery",
    "PostgreSQL",
    "ETL",
    "LangGraph",
    "RAG",
    "DevSecOps",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#impact"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <DepthProvider>
      <SmoothScroll />
      <ScrollProgress />
      <StoryProvider />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Impact />
        <Experience />
        <Testimonials />
        <Flagship />
        <Expansion />
        <MoreSystems />
        <Articles />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      </DepthProvider>
    </>
  );
}
