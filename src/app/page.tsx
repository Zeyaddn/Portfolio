import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import BentoFeatures from '../components/BentoFeatures';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <BentoFeatures />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}
