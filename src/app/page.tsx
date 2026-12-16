import Hero from "./components/Hero";
import ResearchVideo from "./components/ResearchVideo";
import About from "./components/About";
import MissionVision from "./components/MissionVision";
import Services from "./components/Services";
import Values from "./components/Values";
import Team from "./components/Team";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import GalleryPreview from "./components/GalleryPreview";

export default function Home() {
  return (
    <main className="gradient-mesh">
      <ResearchVideo />
      <div className="amber-line" />
      <Hero />
      <div className="amber-line" />
      <MissionVision />
      <div className="amber-line" />
      <GalleryPreview />
      <div className="amber-line" />
      <About />
      <div className="amber-line" />
      <Services />
      <div className="amber-line" />
      <Values />
      <div className="amber-line" />
      <Team />
      <div className="amber-line" />
      <Projects />
      <div className="amber-line" />
      <Contact />
    </main>
  );
}
