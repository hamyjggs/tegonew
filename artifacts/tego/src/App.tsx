import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXTwitter, FaTelegram, FaDiscord } from "react-icons/fa6";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import tegoLogo from "@assets/tego-logo-nobg.png";

const queryClient = new QueryClient();

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

function Home() {
  const [signalState, setSignalState] = useState<"idle" | "showing">("idle");
  const [signalMessage, setSignalMessage] = useState("");

  const checkSignal = () => {
    const messages = ["Wait.", "Move now.", "Not the time.", "Stay sharp."];
    const newMsg = messages[Math.floor(Math.random() * messages.length)];
    
    // Quick re-trigger animation if already showing
    if (signalState === "showing") {
      setSignalState("idle");
      setTimeout(() => {
        setSignalMessage(newMsg);
        setSignalState("showing");
      }, 300);
    } else {
      setSignalMessage(newMsg);
      setSignalState("showing");
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-background text-foreground overflow-hidden">
      {/* Background Noise */}
      <div className="fixed inset-0 z-0 bg-noise mix-blend-overlay"></div>
      
      {/* Subtle ambient glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-secondary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <main className="relative z-10 container mx-auto px-6 pt-12 pb-20 lg:pb-32 flex flex-col items-center justify-center max-w-4xl space-y-32">
        
        {/* HERO */}
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center text-center w-full"
        >
          <motion.div variants={fadeIn} className="relative mb-8 group">
            <div className="absolute inset-0 rounded-full glow-orange-strong opacity-50 blur-xl group-hover:opacity-80 transition-opacity duration-700" />
            <img src={tegoLogo} alt="TEGO Tiger" className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain drop-shadow-2xl z-10" />
          </motion.div>
          
          <motion.p variants={fadeIn} className="text-xl md:text-2xl text-muted-foreground font-light mt-4 mb-12 tracking-wide">
            Built quietly. Moving differently.
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-col items-center gap-4 w-full sm:w-auto">
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button
                onClick={() => document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-bold tracking-wide transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_-5px_rgba(255,140,0,0.6)] active:translate-y-0"
              >
                View Whitepaper
              </button>
              <button
                onClick={() => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 bg-transparent border border-border text-foreground rounded-2xl font-medium tracking-wide transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-1 active:translate-y-0"
              >
                Read the Story
              </button>
            </div>
            <button
              onClick={() => document.getElementById("socials")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 bg-transparent border border-border text-foreground rounded-2xl font-medium tracking-wide transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto"
            >
              Join Community
            </button>
          </motion.div>
        </motion.section>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        {/* ABOUT & STORY */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="text-center space-y-20 w-full max-w-2xl"
        >
          <motion.div variants={fadeIn}>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              TEGO is a community-driven crypto project focused on long-term direction. No hype. No empty promises.
            </p>
          </motion.div>

          <motion.div id="story" variants={fadeIn} className="scroll-mt-24">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight font-display italic">
              "In a world full of noise, the tiger stays silent. It observes, then moves with precision."
            </h2>
          </motion.div>
        </motion.section>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        {/* TOKEN INFO */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="w-full"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div variants={fadeIn} className="bg-card border border-border rounded-[20px] p-8 text-center transition-all duration-500 hover:border-primary/30 hover:bg-card/80">
              <div className="text-sm text-muted-foreground mb-2 tracking-wider uppercase font-medium">Total Supply</div>
              <div className="text-2xl text-white font-bold font-mono">1,000,000,000</div>
            </motion.div>
            
            <motion.div variants={fadeIn} className="bg-card border border-border rounded-[20px] p-8 text-center transition-all duration-500 hover:border-primary/30 hover:bg-card/80">
              <div className="text-sm text-muted-foreground mb-2 tracking-wider uppercase font-medium">Network</div>
              <div className="text-2xl text-white font-bold">Ethereum</div>
            </motion.div>
            
            <motion.div variants={fadeIn} className="bg-card border border-border rounded-[20px] p-8 text-center transition-all duration-500 hover:border-primary/30 hover:bg-card/80">
              <div className="text-sm text-muted-foreground mb-2 tracking-wider uppercase font-medium">Contract</div>
              <div className="text-2xl text-white font-bold opacity-50">Coming soon</div>
            </motion.div>
          </div>
        </motion.section>

        {/* WHITEPAPER */}
        <motion.section 
          id="whitepaper"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="w-full flex flex-col items-center justify-center py-10 scroll-mt-24"
        >
          <button className="px-10 py-5 bg-card border border-primary/20 text-white rounded-2xl font-bold tracking-wide transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:-translate-y-1 hover:shadow-[0_0_40px_-10px_rgba(255,140,0,0.3)] active:translate-y-0 group flex items-center gap-3">
            <span>Download Whitepaper</span>
            <svg className="w-5 h-5 text-primary group-hover:translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </button>
        </motion.section>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        {/* TEGO SIGNAL */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="w-full max-w-lg flex flex-col items-center space-y-8"
        >
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-white tracking-wide">TEGO Signal</h3>
            <p className="text-muted-foreground text-sm">Tap into the current sentiment.</p>
          </div>
          
          <div className="h-[200px] w-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              {signalState === "idle" ? (
                <motion.button 
                  key="button"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  onClick={checkSignal}
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-bold tracking-wide transition-all duration-300 hover:shadow-[0_0_40px_-5px_rgba(255,140,0,0.5)]"
                >
                  Check TEGO Signal
                </motion.button>
              ) : (
                <motion.div 
                  key="card"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -20 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onClick={checkSignal}
                  className="w-full h-full bg-primary/10 border border-primary/50 rounded-3xl flex items-center justify-center cursor-pointer glow-orange-strong backdrop-blur-sm group"
                >
                  <span className="text-4xl font-bold text-white tracking-widest text-glow group-hover:scale-105 transition-transform duration-300">
                    {signalMessage}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        {/* SOCIALS & FOOTER */}
        <motion.section 
          id="socials"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="w-full flex flex-col items-center pt-10 pb-10 gap-12 scroll-mt-24"
        >
          <motion.div variants={fadeIn} className="flex items-center gap-8">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_15px_rgba(255,140,0,0.8)]">
              <FaXTwitter className="w-8 h-8" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_15px_rgba(255,140,0,0.8)]">
              <FaTelegram className="w-8 h-8" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_15px_rgba(255,140,0,0.8)]">
              <FaDiscord className="w-8 h-8" />
            </a>
          </motion.div>

          <motion.div variants={fadeIn} className="flex flex-col items-center gap-4 text-muted-foreground text-sm">
            <img src={tegoLogo} alt="TEGO Logo Small" className="w-8 h-8 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
            <p>© TEGO 2026</p>
            <p className="opacity-50">Contract: Coming soon</p>
          </motion.div>
        </motion.section>

      </main>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
