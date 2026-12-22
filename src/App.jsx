import Background from "./components/Background";
import ScrollProgress from "./components/ScrollProgress";
import ScrollTop from "./components/ScrollTop";
import Nav from "./sections/Nav";
import Hero from "./sections/Hero";
import TechMarquee from "./sections/TechMarquee";
import About from "./sections/About";
import Expertise from "./sections/Expertise";
import Experience from "./sections/Experience";
import Work from "./sections/Work";
import Services from "./sections/Services";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import {showServices} from "./data/content";

export default function App() {
  return (
    <>
      <Background />
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Expertise />
        <Experience />
        <Work />
        {showServices && <Services />}
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
