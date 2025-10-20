import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Timeline from './pages/Timeline';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';

function App() {
  const [activeSection, setActiveSection] = useState('Hero');

  const renderSection = () => {
    switch (activeSection) {
      case 'Hero': return <Hero />;
      case 'About': return <About />;
      case 'Projects': return <Projects />;
      case 'Skills': return <Skills />;
      case 'Certificates': return <Certificates />;
      case 'Timeline': return <Timeline />;
      case 'Contact': return <Contact />;
      default: return <Hero />;
    }
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column"
      style={{ background: "#121212", color: "#E0E0E0" }}
    >
      <Navbar active={activeSection} setActive={setActiveSection} />
      <main className="flex-grow-1 d-flex align-items-center justify-content-center">
        <div className="w-100 px-3 px-md-5 py-5 fade-in">{renderSection()}</div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
