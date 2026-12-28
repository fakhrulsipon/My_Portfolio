import Navbar from "../component/Navbar";
import Skills from "../component/Skills";
import Experience from "../component/Experience";
import Hero from "../component/Hero";
import Services from "../component/Services";
import Projects from "../component/Projects";
import ContactForm from "../component/ContactForm";
import Footer from "../component/Footer";

const MainLayout = () => {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[radial-gradient(circle_at_top_left,rgba(255,126,41,0.06),transparent_34rem),radial-gradient(circle_at_85%_12%,rgba(255,62,108,0.06),transparent_30rem),linear-gradient(180deg,#FAFAFA_0%,#F1F5F9_45%,#FAFAFA_100%)] text-[#0F172A]">
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.025)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.25]" />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-72 bg-gradient-to-b from-[#FF7E29]/5 to-transparent" />
      <section id="home">
        <Navbar></Navbar>
        <section className="relative z-10 pt-20">
          <Hero></Hero>
        </section>
      </section>

      <section id="services" className="relative z-10">
        <Services></Services>
      </section>

      <section id="skills" className="relative z-10">
        <Skills></Skills>
      </section>

      <section id="experience" className="relative z-10">
        <Experience></Experience>
      </section>

      <section id="projects" className="relative z-10">
        <Projects></Projects>
      </section>

      <section id="contact" className="relative z-10">
        <ContactForm></ContactForm>
      </section>

      <div className="relative z-10">
        <Footer></Footer>
      </div>
    </div>
  );
};

export default MainLayout;
