import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";

export const FinalCTA = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const handleWhatsAppClick = () => {
    // Replace with actual WhatsApp number
    window.open("https://wa.me/1234567890?text=Hi%20Bino,%20I%20need%20help%20finding%20a%20service", "_blank");
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-hero relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Try Bino now on WhatsApp
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start finding local services instantly. No signup, no downloads, just message and go.
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Button
              size="lg"
              onClick={handleWhatsAppClick}
              className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold px-10 py-7 text-xl rounded-full shadow-xl hover:shadow-2xl transition-all group"
            >
              <MessageCircle className="mr-3 h-6 w-6" />
              Open in WhatsApp
              <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12 grid md:grid-cols-3 gap-6 text-left"
          >
            {[
              { stat: "500+", label: "Verified Vendors" },
              { stat: "10k+", label: "Services Delivered" },
              { stat: "4.9⭐", label: "Average Rating" },
            ].map((item, index) => (
              <div key={index} className="bg-card/50 backdrop-blur-sm p-6 rounded-2xl border border-border">
                <div className="text-3xl font-bold text-primary mb-1">{item.stat}</div>
                <div className="text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2" />
    </section>
  );
};
