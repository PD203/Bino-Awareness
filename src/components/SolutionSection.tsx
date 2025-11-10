import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Zap, Shield, CheckCircle2 } from "lucide-react";

export const SolutionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              One Message. <span className="text-primary">Multiple Offers.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Just text Bino. Get verified offers from nearby businesses instantly.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">One Chat. Everything.</h3>
                  <p className="text-muted-foreground">No app switching. Just send a message on WhatsApp.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Instant Offers</h3>
                  <p className="text-muted-foreground">Get multiple verified vendor offers in seconds.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Verified Vendors</h3>
                  <p className="text-muted-foreground">Every service provider is pre-verified and rated.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Animation */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-primary blur-3xl opacity-20 rounded-full" />
            <div className="relative space-y-4">
              {["💇 Salon - $25", "🚗 Ride - $12", "🧹 Cleaning - $40", "🔧 Plumber - $60"].map((offer, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.15 }}
                  className="bg-card p-6 rounded-2xl shadow-lg border border-border hover:border-primary/50 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold">{offer}</p>
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">⭐ 4.8 • Verified • Nearby</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
