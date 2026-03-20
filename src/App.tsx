import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portrait from './components/Portrait';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Portrait />
      <About />
      <Skills />
      <Certifications />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;
