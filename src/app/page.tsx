import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import dynamic from 'next/dynamic';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Stats from '../components/Stats';
import Contact from '../components/Contact';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

// Lazy load heavy 3D components
const BentoFeatures = dynamic(() => import('../components/BentoFeatures'));

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <BentoFeatures />
      <Skills />
      <Projects />
      <Stats />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
