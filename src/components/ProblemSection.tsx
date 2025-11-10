import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Search, Calculator, Clock } from "lucide-react";

export const ProblemSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section ref={ref} className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Tired of switching apps, calling vendors, or googling endlessly?
            </h2>
            <p className="text-xl text-muted-foreground">
              Finding local services shouldn't take 10 tabs and 20 minutes.
            </p>
          </motion.div>

          {/* Right: Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-destructive/10 blur-3xl rounded-full" />
            <div className="relative bg-card p-8 rounded-2xl shadow-lg border border-border">
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[Search, Phone, Calculator, Clock, Search, Phone].map((Icon, i) => (
                  <div key={i} className="bg-muted/50 aspect-square rounded-xl flex items-center justify-center opacity-40">
                    <Icon className="h-8 w-8 text-muted-foreground" />
                  </div>
                ))}
              </div>
              <p className="text-center text-muted-foreground font-medium">
                Too many apps. Too much frustration.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
