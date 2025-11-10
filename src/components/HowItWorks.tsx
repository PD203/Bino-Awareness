import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageSquare, Sparkles, CheckCircle2, PartyPopper } from "lucide-react";

export const HowItWorks = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const steps = [
    {
      icon: MessageSquare,
      title: "Send a query",
      description: "Type what you need in WhatsApp",
      illustration: "💬",
    },
    {
      icon: Sparkles,
      title: "Bino replies with offers",
      description: "Get multiple verified vendor options",
      illustration: "✨",
    },
    {
      icon: CheckCircle2,
      title: "You choose + confirm",
      description: "Pick the best offer and book instantly",
      illustration: "✅",
    },
    {
      icon: PartyPopper,
      title: "It's booked!",
      description: "Service scheduled, all in one chat",
      illustration: "🎉",
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
        </motion.div>

        <div className="space-y-12 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Text side */}
              <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg">
                    {index + 1}
                  </div>
                  <h3 className="text-2xl font-bold">{step.title}</h3>
                </div>
                <p className="text-lg text-muted-foreground">{step.description}</p>
              </div>

              {/* Illustration side */}
              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <div className="bg-card p-8 rounded-2xl shadow-md border border-border flex items-center justify-center aspect-video">
                  <div className="text-center">
                    <div className="text-7xl mb-4">{step.illustration}</div>
                    <step.icon className="h-12 w-12 text-primary mx-auto" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
