import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import HowItWorks from '../components/HowItWorks';
import Footer from '../components/Footer';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

export default function Home() {

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      
      const element = document.getElementById(id);

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 100); // important for render delay
      }
    }
  }, [location]);

  return (
    <div className="bg-bg-white">
      <Navbar />
      <main className="pt-20">
        <HeroSection />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
