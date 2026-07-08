import './index.css';
import SpaceBackground from './components/SpaceBackground';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

function Divider() {
  return (
    <div className="content-wrap">
      <div className="divider" />
    </div>
  );
}

export default function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Layer 0: Space canvas */}
      <SpaceBackground />

      {/* Layer 1: Mouse glow */}
      <MouseGlow />

      {/* Layer 2: All content */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Navbar />
        <main>
          <Hero />
          <Divider />
          <About />
          <Divider />
          <Skills />
          <Divider />
          <Projects />
          <Divider />
          <Experience />
          <Divider />
          <Achievements />
          <Divider />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
