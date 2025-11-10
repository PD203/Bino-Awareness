import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MessageCircle, Zap, Shield } from "lucide-react";

export const SolutionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const features = [
    {
      icon: MessageCircle,
      title: "One Chat. Everything.",
      description: "No app switching. Just send a message on WhatsApp.",
    },
    {
      icon: Zap,
      title: "Instant Offers",
      description: "Get multiple verified vendor offers in seconds.",
    },
    {
      icon: Shield,
      title: "Verified Vendors",
      description: "Every service provider is pre-verified and rated.",
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Bino Makes It <span className="text-primary">Simple</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            With Bino, just send a message and get offers from verified vendors instantly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card p-8 rounded-2xl shadow-md border border-border hover:shadow-lg transition-shadow"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative max-w-md mx-auto"
        >
          <div className="absolute -inset-4 bg-gradient-primary blur-2xl opacity-20 rounded-full" />
          <div className="relative bg-card p-6 rounded-2xl shadow-xl border-2 border-primary/20">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-semibold">Just WhatsApp</h4>
                <p className="text-xs text-muted-foreground">No new app needed</p>
              </div>
            </div>
            <div className="bg-secondary p-4 rounded-xl">
              <p className="text-sm text-foreground">
                "Need a plumber" → Get 3 offers instantly 🔧
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
