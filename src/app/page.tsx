import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TerminalSection from "@/components/TerminalSection";
import Timeline from "@/components/Timeline";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 space-y-16">
        <Hero />
        <TerminalSection />
        <Timeline />
        <Projects />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
