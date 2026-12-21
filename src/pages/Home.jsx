
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import IndustryCards from '../components/IndustryCards';
import FeaturedProjects from '../components/FeaturedProjects';

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <IndustryCards />
        <FeaturedProjects />
      </main>
    </>
  );
}
