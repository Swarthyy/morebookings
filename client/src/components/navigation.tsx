import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToDemo = () => {
    const element = document.getElementById('pilot-offer');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'nav-blur border-b border-border' : ''
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <div className="text-xl font-bold text-foreground" data-testid="logo">
              More Bookings
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <button
                onClick={() => scrollToSection('results')}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="link-results"
              >
                Results
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="link-how-it-works"
              >
                How It Works
              </button>
              <button
                onClick={() => scrollToSection('pricing')}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="link-pricing"
              >
                Pricing
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="link-faq"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('footer')}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="link-about"
              >
                About
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={scrollToDemo}
              className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-medium hover:scale-105 transition-transform duration-200"
              data-testid="button-book-demo-nav"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
