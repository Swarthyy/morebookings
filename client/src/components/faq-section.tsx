import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function FAQSection() {
  const faqs = [
    {
      question: "How quickly can you set this up?",
      answer: "We can have your AI receptionist live within 48 hours of signing up. Most setups are complete same-day."
    },
    {
      question: "Does it work with my existing website and tools?",
      answer: "Yes, we integrate with all major website builders, Google Forms, Facebook Lead Ads, and calendar systems."
    },
    {
      question: "What if I'm not getting more bookings?",
      answer: "We track everything and optimize continuously. If you're not seeing results in 30 days, we'll refund your first month."
    },
    {
      question: "How does the AI know about kitchen and bathroom renovations?",
      answer: "We train the AI specifically on renovation industry knowledge and your business details. It knows the right questions to qualify leads properly."
    },
    {
      question: "Can I pause or cancel anytime?",
      answer: "Absolutely. No contracts, no lock-ins. Pause during slow periods or cancel with 30 days notice."
    }
  ];

  return (
    <section id="faq" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold gradient-text mb-4">Frequently Asked Questions</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-4" data-testid="faq-accordion">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="glass-card rounded-2xl border border-border overflow-hidden"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="px-6 py-6 text-left hover:bg-accent/50 transition-colors duration-200 [&[data-state=open]>svg]:rotate-180">
                  <span className="font-semibold text-foreground">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
