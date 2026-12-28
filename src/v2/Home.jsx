import "./v2.css";
import Nav from "./Nav";
import Hero from "./Hero";
import Strip from "./Strip";
import Services from "./Services";
import Projects from "./Projects";
import Experience from "./Experience";
import Skills from "./Skills";
import Contact from "./Contact";
import Footer from "./Footer";
import Collab from "./Collab";
import Cursor from "./Cursor";
import Reveal from "./Reveal";

/** Redesigned home page (dark, premium). The previous design still lives in src/layout/MainLayout.jsx. */
export default function Home() {
  return (
    <div className="v2">
      <Nav />
      <main>
        <Hero />
        <Strip />
        <Services />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <Collab />
      <Cursor />
      <Reveal />
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
