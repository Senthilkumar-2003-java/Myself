import { useRef } from 'react';
import usePortfolioMotion from './hooks/usePortfolioMotion';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  usePortfolioMotion(appRef, progressRef);
  return (
    <div className="portfolio-app overflow-x-clip" ref={appRef}>
      <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
