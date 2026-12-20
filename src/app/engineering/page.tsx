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
import { pageMetadata } from "@/data/metadata";

export const metadata = pageMetadata(
  "/engineering",
  "Freelance Python Developer · Django & FastAPI",
  "Explore Keshav Sharma’s Python projects, from Django checkout and inventory to automated API testing with FastAPI. See the design choices behind each build.",
);

export const viewport = { themeColor: "#04040a" };

export default function Engineering() {
  return (
    <div className="noise">
      <a
        href="#systems"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Skip to content
      </a>

      <DepthProvider>
        <SmoothScroll />
        <ScrollProgress />
        <StoryProvider>
          <Nav />
          <main className="relative z-10">
            <Hero />
            <MoreSystems />
            <Expansion />
            <Impact />
            <Experience />
            <Testimonials />
            <Flagship />
            <Articles />
            <Skills />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </StoryProvider>
      </DepthProvider>
    </div>
  );
}
