import { useState, useEffect, useRef } from 'react';
import Preloader from '../components/Preloader';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const Portfolio = () => {
  const [isLoading, setIsLoading] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let scroll: any;
    if (!isLoading && scrollRef.current) {
      import('locomotive-scroll').then((LocomotiveScroll) => {
        scroll = new LocomotiveScroll.default({
          el: scrollRef.current!,
          smooth: true,
          multiplier: 0.7, // lebih ringan
          class: 'is-reveal',
          smartphone: {
            smooth: false // matikan smooth di mobile agar lebih ringan
          },
          tablet: {
            smooth: true
          }
        });
      });
    }
    return () => {
      if (scroll) scroll.destroy();
    };
  }, [isLoading]);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      
      
      {!isLoading && (
        <>
          <Navigation />
          <div ref={scrollRef} data-scroll-container>
            <main>
              <div data-scroll-section>
                <HeroSection />
              </div>
              
              <div >
                <AboutSection />
              </div>
              
              <div >
                <ProjectsSection />
              </div>
              
              <div >
                <ContactSection />      
             
                <Footer />
              </div>
            </main>
          </div>
        </>
      )}
    </div>
  );
};

export default Portfolio;