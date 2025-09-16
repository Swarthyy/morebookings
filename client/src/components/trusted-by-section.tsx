import { motion } from "framer-motion";
import { Smartphone, Calendar, TrendingUp } from "lucide-react";

export default function TrustedBySection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Trusted By Strip */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm text-muted-foreground mb-8">Trusted by Melbourne renovators</p>
          <div className="flex justify-center items-center space-x-12 opacity-40">
            <div className="w-24 h-8 bg-muted rounded" data-testid="logo-placeholder-1"></div>
            <div className="w-20 h-8 bg-muted rounded" data-testid="logo-placeholder-2"></div>
            <div className="w-28 h-8 bg-muted rounded" data-testid="logo-placeholder-3"></div>
            <div className="w-22 h-8 bg-muted rounded" data-testid="logo-placeholder-4"></div>
            <div className="w-26 h-8 bg-muted rounded" data-testid="logo-placeholder-5"></div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            className="glass-card rounded-2xl p-8 hover-lift"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-testid="card-never-miss-lead"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Smartphone className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md font-medium">
                SMS + Email
              </span>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Never Miss a Lead</h3>
            <p className="text-muted-foreground">Instant SMS + email follow-ups when you're on site.</p>
          </motion.div>

          <motion.div
            className="glass-card rounded-2xl p-8 hover-lift"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            data-testid="card-bookings-autopilot"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Calendar className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md font-medium">
                Automated
              </span>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Bookings on Autopilot</h3>
            <p className="text-muted-foreground">We turn interest into confirmed quote appointments.</p>
          </motion.div>

          <motion.div
            className="glass-card rounded-2xl p-8 hover-lift"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            data-testid="card-proven-roi"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-accent-foreground" />
              </div>
              <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-md font-medium">
                ROI
              </span>
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-3">Proven ROI</h3>
            <p className="text-muted-foreground">One extra job can repay a year of service.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
