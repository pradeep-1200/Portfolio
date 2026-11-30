import './index.css';
import { FocusProvider } from './context/FocusContext';
import IntroLoader from './components/IntroLoader';
import Backdrop from './components/Backdrop';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';

export default function App() {
  return (
    <FocusProvider>
      <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-primary)' }}>
        <IntroLoader />

        {/* Layer 0: Quiet Dark ambient backdrop */}
        <Backdrop />

        {/* Layer 1: Subtle cursor glow */}
        <MouseGlow />

        {/* Layer 2: Sticky index rail + main content */}
        <div className="app-shell" style={{ position: 'relative', zIndex: 2 }}>
          <Navbar />
          <div className="app-main">
            <main>
              <Hero />
              <TechMarquee />
              <About />
              <Skills />
              <Projects />
              <Experience />
              <Achievements />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
        <CommandPalette />
      </div>
    </FocusProvider>
  );
}
