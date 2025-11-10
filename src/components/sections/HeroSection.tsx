import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";

const chatMessages = [
  { type: "user", text: "Looking for a good restaurant near me" },
  { type: "bino", text: "I found 3 great restaurants nearby! Here are the top picks:" },
  { type: "bino", text: "🍽️ Spice Hub - ₹500 avg | 4.7⭐ | North Indian | 2km away" },
  { type: "bino", text: "🍝 Pasta Palace - ₹600 avg | 4.8⭐ | Italian | 1.2km away" },
  { type: "bino", text: "Which one would you like to reserve?" },
];


export const HeroSection = () => {
  const [showChat, setShowChat] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Find anything.{" "}
              <span className="text-primary">Instantly.</span>
              <br />
              Over WhatsApp.
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl">
              Bino connects you to Local Businesses, Transportation, Restaurants, Hotels & Stays, Travels & Tours, Home Services, Professional Services and Healthcare — all by just sending a message.
            </p>
            <Button
              size="lg"
              onClick={() => setShowChat(!showChat)}
              className="bg-primary hover:bg-primary-dark text-primary-foreground font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
            >
             <FaWhatsapp /> 
              Try a sample search
            </Button>
          </motion.div>

          {/* Right side - WhatsApp Chat Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-card rounded-3xl shadow-lg overflow-hidden border border-border">
              {/* WhatsApp header */}
              <div className="bg-primary text-primary-foreground p-4 flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-foreground rounded-full flex items-center justify-center">
                <FaWhatsapp style={{ color: 'rgb(90 62 223)'}}  />
                </div>
                <div>
                  <h3 className="font-semibold">Bino</h3>
                  <p className="text-xs opacity-90">Online</p>
                </div>
              </div>

              {/* Chat area */}
              <div className="bg-secondary/30 p-4 min-h-[400px] space-y-3">
                {showChat && (
                  <>
                    {chatMessages.map((message, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.5, duration: 0.3 }}
                        className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] p-3 rounded-2xl ${
                            message.type === "user"
                              ? "bg-primary text-primary-foreground rounded-tr-sm"
                              : "bg-card text-card-foreground rounded-tl-sm shadow-sm"
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                        </div>
                      </motion.div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
};
