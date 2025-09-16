import { motion } from "framer-motion";
import { Calendar, CheckCircle, Clock, Zap } from "lucide-react";

export default function HeroSection() {
  const scrollToDemo = () => {
    const element = document.getElementById('pilot-offer');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToHowItWorks = () => {
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <h1 className="text-6xl lg:text-7xl font-bold gradient-text tracking-tight leading-none">
                More Bookings.<br />More Jobs.
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                We help Melbourne's kitchen & bathroom renovators turn missed calls and old leads into booked quote appointments—on autopilot.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToDemo}
                className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:scale-105 transition-transform duration-200"
                data-testid="button-book-demo-hero"
              >
                Book a Demo
              </button>
              <button
                onClick={scrollToHowItWorks}
                className="border border-border text-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:bg-accent transition-colors duration-200"
                data-testid="button-see-how-it-works"
              >
                See How It Works
              </button>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Booking Calendar Mock */}
            <div className="glass-card rounded-2xl p-6 max-w-md mx-auto" data-testid="calendar-mock">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Quote Calendar
                </h3>
                <div className="text-sm text-muted-foreground">December 2024</div>
              </div>
              <div className="space-y-3">
                <motion.div
                  className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-200"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">Kitchen Reno - Toorak</div>
                    <div className="text-xs text-muted-foreground">Today 2:00 PM</div>
                  </div>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                </motion.div>
                <motion.div
                  className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">Bathroom - South Yarra</div>
                    <div className="text-xs text-muted-foreground">Tomorrow 10:00 AM</div>
                  </div>
                  <Clock className="w-4 h-4 text-blue-500" />
                </motion.div>
                <motion.div
                  className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg border border-purple-200"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">Full Reno - Brighton</div>
                    <div className="text-xs text-muted-foreground">Friday 3:30 PM</div>
                  </div>
                  <Calendar className="w-4 h-4 text-purple-500" />
                </motion.div>
              </div>
            </div>

            {/* Floating Badges */}
            <motion.div
              className="floating-badge absolute -top-4 -right-4 bg-white border border-border rounded-xl px-4 py-2 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="text-sm font-medium text-foreground">Booked quotes</div>
              <div className="text-xs text-muted-foreground">+37% this month</div>
            </motion.div>
            <motion.div
              className="floating-badge absolute -bottom-4 -left-4 bg-white border border-border rounded-xl px-4 py-2 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0 }}
              style={{ animationDelay: '-1s' }}
            >
              <div className="text-sm font-medium text-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                &lt;5 min follow-ups
              </div>
              <div className="text-xs text-muted-foreground">AI-powered</div>
            </motion.div>
            <motion.div
              className="floating-badge absolute top-1/2 -right-8 bg-white border border-border rounded-xl px-4 py-2 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
              style={{ animationDelay: '-2s' }}
            >
              <div className="text-sm font-medium text-foreground flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Never miss a lead
              </div>
              <div className="text-xs text-muted-foreground">24/7 capture</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
