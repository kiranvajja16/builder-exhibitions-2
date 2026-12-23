
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import IndustryCards from '../components/IndustryCards';
import FeaturedProjects from '../components/FeaturedProjects';
import ExhibitionScene from '../components/ExhibitionScene';
import ContactSection from '../components/ContactSection';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <IndustryCards />
        <FeaturedProjects />
        <ExhibitionScene />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
