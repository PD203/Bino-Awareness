import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Phone, Search, Calculator, Clock } from "lucide-react";

export const ProblemSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const problems = [
    { icon: Search, text: "Endless searching across multiple apps" },
    { icon: Phone, text: "Countless calls to verify availability" },
    { icon: Calculator, text: "Manual price comparisons" },
    { icon: Clock, text: "Hours wasted just to find one service" },
  ];

  return (
    <section ref={ref} className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">The Hassle Today</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Finding reliable local services usually means switching between apps, endless calls, and comparing prices manually.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card p-6 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow"
            >
              <div className="bg-destructive/10 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <problem.icon className="h-6 w-6 text-destructive" />
              </div>
              <p className="text-foreground font-medium">{problem.text}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-destructive/20 to-destructive/10 blur-xl rounded-full" />
          <div className="relative bg-card p-8 rounded-2xl shadow-lg border border-border">
            <div className="flex flex-wrap gap-4 justify-center items-center opacity-40">
              {["App 1", "App 2", "App 3", "App 4", "App 5", "Browser", "Phone"].map((app, i) => (
                <div key={i} className="bg-muted px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground">
                  {app}
                </div>
              ))}
            </div>
            <p className="text-center text-muted-foreground mt-6 font-medium">
              Too many tools. Too much time wasted.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
