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
      title: "Type your need",
      description: "Send a message about what you're looking for",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Sparkles,
      title: "Bino replies with offers",
      description: "Get multiple verified vendor offers instantly",
      color: "bg-accent/10 text-accent",
    },
    {
      icon: CheckCircle2,
      title: "You pick + confirm",
      description: "Choose the best offer and confirm your booking",
      color: "bg-primary-light/20 text-primary-dark",
    },
    {
      icon: PartyPopper,
      title: "Job done, all in WhatsApp",
      description: "Service delivered, payment handled, all in one chat",
      color: "bg-primary/10 text-primary",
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
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to get anything you need, right from WhatsApp
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-20 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative"
              >
                <div className="bg-card p-8 rounded-2xl shadow-md border border-border hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className="relative">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${step.color}`}>
                      <step.icon className="h-8 w-8" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-card px-6 py-3 rounded-full shadow-md border border-border">
            <p className="text-muted-foreground">
              <span className="font-semibold text-primary">Average time:</span> Less than 2 minutes from ask to book
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
