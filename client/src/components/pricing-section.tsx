import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function PricingSection() {
  const scrollToDemo = () => {
    const element = document.getElementById('pilot-offer');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold gradient-text mb-4">Simple Pricing</h2>
          <p className="text-xl text-muted-foreground mb-16">One plan, everything included</p>
        </motion.div>

        <div className="max-w-md mx-auto">
          <motion.div
            className="glass-card rounded-3xl p-8 hover-lift"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            data-testid="pricing-card"
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-2">Done-For-You</h3>
              <div className="text-5xl font-bold gradient-text mb-2">$397</div>
              <div className="text-muted-foreground">per month</div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-foreground">AI receptionist setup</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-foreground">Automated follow-up sequences</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-foreground">Calendar integration</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-foreground">Live dashboard</span>
              </div>
              <div className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-primary" />
                <span className="text-foreground">Ongoing optimization</span>
              </div>
            </div>

            <button
              onClick={scrollToDemo}
              className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold text-lg hover:scale-105 transition-transform duration-200 mb-4"
              data-testid="button-get-started"
            >
              Get Started
            </button>

            <p className="text-sm text-muted-foreground">Pause/cancel anytime. No lock-in.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
