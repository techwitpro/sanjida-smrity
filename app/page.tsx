import About from "./components/About";
import BrandPlayground from "./components/BrandPlayground";
import Contact from "./components/Contact";
import FAQ from "./components/FAQ";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Marquee from "./components/Marquee";
import Nav from "./components/Nav";
import Process from "./components/Process";
import Reviews from "./components/Reviews";
import Services from "./components/Services";
import SmoothScroll from "./components/SmoothScroll";
import Work from "./components/Work";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Intro />
      <div className="grain" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Services />
        <BrandPlayground />
        <About />
        <Reviews />
        <Process />
        <FAQ />
      </main>
      <Contact />
    </>
  );
}
