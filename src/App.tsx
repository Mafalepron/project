import { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import TeamSection from './components/TeamSection';
import ContactForm from './components/ContactForm';
import ContactInfo from './components/ContactInfo';

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 100; // Offset to keep header visible
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - headerHeight;
      
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  // Generate stars
  const stars = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 5
  }));

  return (
    <div className="text-white relative" style={{ width: '100%', overflowX: 'hidden' }}>
      <div className="fixed inset-0" style={{
        background: 'linear-gradient(180deg, #6B7BC8 0%, #7B7BC8 10%, #8B7BC8 20%, #7B6BA8 35%, #8B7BB8 50%, #9B7BA8 65%, #AB8BB8 75%, #C89EC4 85%, #E6B5C4 92%, #F5C4B8 100%)',
        zIndex: -1
      }} />

      {/* Twinkling stars - fixed position, behind everything */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--duration': `${star.duration}s`,
              '--delay': `${star.delay}s`
            } as React.CSSProperties & { '--duration': string; '--delay': string }}
          />
        ))}
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
        <Header 
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          scrollToSection={scrollToSection}
        />

        <HeroSection 
          isVisible={isVisible}
          currentSlide={currentSlide}
        />

        <ServicesSection scrollToSection={scrollToSection} />

        <TeamSection />

        <ContactForm />

        <ContactInfo />
      </div>
    </div>
  );
}

export default App;
