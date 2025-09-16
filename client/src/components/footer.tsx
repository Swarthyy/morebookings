import { motion } from "framer-motion";

export default function Footer() {
  const scrollToDemo = () => {
    const element = document.getElementById('pilot-offer');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer id="footer" className="py-16 px-6 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-8">
            <div className="text-xl font-bold text-foreground" data-testid="footer-logo">
              More Bookings
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="link-privacy"
              >
                Privacy
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="link-terms"
              >
                Terms
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                data-testid="link-contact"
              >
                Contact
              </a>
              <span className="text-muted-foreground" data-testid="text-abn">
                ABN: 12 345 678 901
              </span>
            </div>
          </div>
          <button
            onClick={scrollToDemo}
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-medium hover:scale-105 transition-transform duration-200"
            data-testid="button-book-demo-footer"
          >
            Book a Demo
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
