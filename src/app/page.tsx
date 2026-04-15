import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BentoFeatures from '../components/BentoFeatures';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Stats from '../components/Stats';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BentoFeatures />
      <Skills />
      <Projects />
      <Stats />
      <Contact />
      <Footer />
    </main>
  );
}
