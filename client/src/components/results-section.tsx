import { motion } from "framer-motion";

export default function ResultsSection() {
  return (
    <section
      id="results"
      className="py-24 px-6"
      style={{
        background: "linear-gradient(135deg, var(--results-dark) 0%, var(--results-darker) 100%)"
      }}
    >
      <div className="max-w-7xl mx-auto text-center">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div
            className="glass-card stat-glow rounded-2xl p-8 bg-white/10 border-white/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-testid="stat-bookings"
          >
            <div className="text-4xl font-bold text-white mb-2">+37%</div>
            <div className="text-white/70">more bookings</div>
          </motion.div>
          <motion.div
            className="glass-card stat-glow rounded-2xl p-8 bg-white/10 border-white/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            data-testid="stat-missed-leads"
          >
            <div className="text-4xl font-bold text-white mb-2">0</div>
            <div className="text-white/70">missed leads</div>
          </motion.div>
          <motion.div
            className="glass-card stat-glow rounded-2xl p-8 bg-white/10 border-white/20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            data-testid="stat-appointments"
          >
            <div className="text-4xl font-bold text-white mb-2">3–7</div>
            <div className="text-white/70">extra quote appointments</div>
          </motion.div>
        </div>

        {/* Testimonial */}
        <motion.div
          className="glass-card rounded-2xl p-8 max-w-2xl mx-auto bg-white/10 border-white/20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          data-testid="testimonial"
        >
          <p className="text-lg text-white/90 mb-4">
            "We went from 2-3 quotes per week to 8-10. The AI actually sounds more professional than my actual receptionist."
          </p>
          <div className="text-white/70">— Sarah Chen, Kitchen Renovations Melbourne</div>
        </motion.div>
      </div>
    </section>
  );
}
