import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaXTwitter, FaTelegram, FaDiscord } from "react-icons/fa6";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Lightbulb,
  Compass,
  Layers,
  Users,
  Target,
  Telescope,
} from "lucide-react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import tegoLogo from "@assets/tego-logo-nobg.png";
import storyImg1 from "@assets/story/ChatGPT_Image_Apr_24,_2026,_10_30_49_PM_1777059091342.webp";
import storyImg2 from "@assets/story/ChatGPT_Image_Apr_24,_2026,_10_30_53_PM_1777059097061.webp";
import storyImg3 from "@assets/story/ChatGPT_Image_Apr_24,_2026,_10_31_02_PM_1777059103895.webp";
import storyImg4 from "@assets/story/ChatGPT_Image_Apr_24,_2026,_10_31_09_PM_1777059108911.webp";
import storyImg5 from "@assets/story/ChatGPT_Image_Apr_24,_2026,_10_31_14_PM_1777059114279.webp";
import storyImg6 from "@assets/story/ChatGPT_Image_Apr_24,_2026,_10_31_20_PM_1777059117988.webp";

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

const storySlides = [
  {
    title: "The Beginning",
    text: "In a quiet place, far from the noise, there was a small tiger named TEGO.\nNot the biggest. Not trying to be.\nBut he had something different: curiosity.",
    image: storyImg1,
  },
  {
    title: "The Questions",
    text: "He kept wondering:\nWhy is everything so complicated?\nWhy is everyone always rushing?\nIt didn't feel right.\nLike something simpler was missing.",
    image: storyImg2,
  },
  {
    title: "The Decision",
    text: "One day, he left.\nNot to prove anything.\nNot to compete.\nJust to see for himself…\nand find his own way.",
    image: storyImg3,
  },
  {
    title: "The World",
    text: "He entered a world full of noise.\nPeople rushing.\nDecisions made in seconds.\nEveryone chasing something.\nAt first… he felt lost.",
    image: storyImg4,
  },
  {
    title: "The Change",
    text: "But he stayed.\nHe explored. He learned. He slowed down.\nThe world didn't get easier—\nbut he became calmer.\nAnd slowly… people noticed.",
    image: storyImg5,
  },
  {
    title: "The Community",
    text: "He wasn't perfect. But he was real.\nPeople gathered around him—\nnot for a goal, but for a feeling.\nA space without pressure.\nA place to just be.\nWhat started alone… became something bigger.\nAnd this is just the beginning.",
    image: storyImg6,
  },
];

function StorySection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    storySlides.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, []);

  const paginate = (dir: number) => {
    setDirection(dir);
    setIndex((prev) => (prev + dir + storySlides.length) % storySlides.length);
  };

  const goTo = (i: number) => {
    setDirection(i > index ? 1 : -1);
    setIndex(i);
  };

  const slide = storySlides[index];
  const isImageRight = index % 2 === 1;

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <motion.section
      id="story"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeIn}
      className="w-full scroll-mt-24"
    >
      <div className="text-center mb-12">
        <p className="text-sm tracking-[0.3em] text-primary/80 uppercase mb-3 font-medium">
          TEGO Story
        </p>
        <h2 className="text-3xl md:text-4xl text-white font-display">
          Where Inspiration Began
        </h2>
      </div>

      <div className="relative bg-card/40 border border-border rounded-3xl p-6 md:p-10 backdrop-blur-sm overflow-hidden min-h-[460px] md:min-h-[420px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
              isImageRight ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="relative aspect-[3/2] w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-primary/20 shadow-[0_0_40px_-10px_rgba(255,140,0,0.3)] group">
              <div className="absolute -inset-10 bg-primary/10 blur-3xl rounded-full pointer-events-none" />
              <img
                src={slide.image}
                alt={slide.title}
                loading="eager"
                decoding="async"
                className="relative w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="text-center md:text-left space-y-5">
              <div>
                <span className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
                  Chapter {index + 1} / {storySlides.length}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white mt-2 font-display">
                  {slide.title}
                </h3>
              </div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed whitespace-pre-line">
                {slide.text}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          aria-label="Previous chapter"
          onClick={() => paginate(-1)}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/60 border border-border text-foreground flex items-center justify-center transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary backdrop-blur-md"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          aria-label="Next chapter"
          onClick={() => paginate(1)}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/60 border border-border text-foreground flex items-center justify-center transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary backdrop-blur-md"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 mt-8">
        {storySlides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to chapter ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index
                ? "w-8 bg-primary shadow-[0_0_10px_rgba(255,140,0,0.6)]"
                : "w-2 bg-border hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </motion.section>
  );
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

const whitepaperSlides = [
  {
    label: "01",
    title: "Introduction",
    text: "TEGO is not a product. It is a posture. A small, deliberate movement in a market built on noise. This is the long version of what we believe.",
    Icon: Sparkles,
  },
  {
    label: "02",
    title: "The Idea",
    text: "We started with a simple question: what would crypto look like if it stopped shouting? TEGO is our quiet answer — built around patience, presence, and a community that doesn't need to chase.",
    Icon: Lightbulb,
  },
  {
    label: "03",
    title: "Philosophy",
    text: "Move slow. Stay sharp. Speak less. Real strength is calm. We refuse hype cycles, fake urgency, and inflated promises. TEGO grows the way trees do — steadily, in silence.",
    Icon: Compass,
  },
  {
    label: "04",
    title: "Structure",
    text: "A fixed supply of one billion. Deployed on Ethereum. No hidden allocations, no team unlocks engineered to dilute holders. The ledger is the contract — clear, public, immutable.",
    Icon: Layers,
  },
  {
    label: "05",
    title: "Community",
    text: "TEGO belongs to the people who show up. No insiders. No paid voices. Just a circle of holders who chose presence over speculation. The community is the product.",
    Icon: Users,
  },
  {
    label: "06",
    title: "Direction",
    text: "Listings, partnerships, and integrations will come — but only when they serve the holders. Every step is taken on purpose. We move when it matters, not when the timeline says so.",
    Icon: Target,
  },
  {
    label: "07",
    title: "Outlook",
    text: "TEGO is the beginning of something quieter. A new tone for crypto. A culture, not a coin. The road is long. We are not in a hurry.",
    Icon: Telescope,
  },
];

function WhitepaperSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goTo = (i: number) => {
    const next = (i + whitepaperSlides.length) % whitepaperSlides.length;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };
  const paginate = (dir: number) => goTo(index + dir);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.getElementById("whitepaper");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;
      if (e.key === "ArrowRight") paginate(1);
      if (e.key === "ArrowLeft") paginate(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  const slide = whitepaperSlides[index];
  const isImageRight = index % 2 === 0;
  const Icon = slide.Icon;

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
  };

  return (
    <motion.section
      id="whitepaper"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={fadeIn}
      className="w-full scroll-mt-24"
    >
      <div className="text-center mb-12">
        <p className="text-sm tracking-[0.3em] text-primary/80 uppercase mb-3 font-medium">
          Whitepaper
        </p>
        <h2 className="text-3xl md:text-4xl text-white font-display">
          The long version, told slowly.
        </h2>
      </div>

      <div className="relative bg-card/30 border border-border rounded-3xl overflow-hidden backdrop-blur-sm min-h-[560px] md:min-h-[480px]">
        {/* Ambient glow following slide */}
        <motion.div
          key={`glow-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
        </motion.div>

        <div className="relative h-full p-8 md:p-14 flex items-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center w-full ${
                isImageRight ? "" : "md:[&>*:first-child]:order-2"
              }`}
            >
              {/* Text */}
              <div className="text-center md:text-left space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                  className="text-xs tracking-[0.4em] text-primary uppercase font-medium"
                >
                  Chapter {slide.label}
                </motion.div>
                <motion.h3
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  className="text-4xl md:text-5xl lg:text-6xl text-white font-display tracking-tight leading-[1.05]"
                >
                  {slide.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.7 }}
                  className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md mx-auto md:mx-0"
                >
                  {slide.text}
                </motion.p>
              </div>

              {/* Visual */}
              <div className="relative aspect-square w-full max-w-sm mx-auto flex items-center justify-center">
                <motion.div
                  animate={{ y: [0, -14, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  {/* Outer ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 border border-primary/15 rounded-full"
                  />
                  {/* Mid ring */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-12 border border-primary/25 rounded-full"
                  />
                  {/* Glow disc */}
                  <div className="absolute inset-20 rounded-full bg-gradient-to-br from-primary/30 via-primary/10 to-transparent blur-2xl" />
                  {/* Icon core */}
                  <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full bg-card/80 border border-primary/40 backdrop-blur-md flex items-center justify-center shadow-[0_0_60px_-10px_rgba(255,140,0,0.6)]">
                    <Icon className="w-12 h-12 md:w-14 md:h-14 text-primary" strokeWidth={1.4} />
                  </div>
                  {/* Floating dots */}
                  <motion.div
                    animate={{ y: [0, -8, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-6 right-10 w-1.5 h-1.5 rounded-full bg-primary"
                  />
                  <motion.div
                    animate={{ y: [0, -10, 0], opacity: [0.3, 0.9, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-10 left-6 w-1 h-1 rounded-full bg-secondary"
                  />
                  <motion.div
                    animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="absolute bottom-16 right-16 w-1 h-1 rounded-full bg-primary/70"
                  />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Arrows */}
        <button
          aria-label="Previous chapter"
          onClick={() => paginate(-1)}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/60 border border-border text-foreground flex items-center justify-center transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary backdrop-blur-md"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          aria-label="Next chapter"
          onClick={() => paginate(1)}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-background/60 border border-border text-foreground flex items-center justify-center transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary backdrop-blur-md"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Vertical progress on desktop */}
        <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-3 z-10">
          {whitepaperSlides.map((s, i) => (
            <button
              key={i}
              aria-label={`Go to ${s.title}`}
              onClick={() => goTo(i)}
              className={`group relative w-2 h-2 rounded-full transition-all duration-300 ${
                i === index ? "bg-primary shadow-[0_0_10px_rgba(255,140,0,0.7)]" : "bg-border hover:bg-muted-foreground"
              }`}
            >
              <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {s.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal dots on mobile */}
      <div className="flex md:hidden items-center justify-center gap-2 mt-6">
        {whitepaperSlides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to chapter ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-8 bg-primary shadow-[0_0_10px_rgba(255,140,0,0.6)]" : "w-2 bg-border"
            }`}
          />
        ))}
      </div>

      <div className="text-center mt-10 text-xs text-muted-foreground/70 tracking-wider hidden md:block">
        Use ← → keys to navigate
      </div>
    </motion.section>
  );
}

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

      {/* Top-left social buttons */}
      <div className="fixed top-4 left-4 md:top-6 md:left-6 z-50 flex items-center gap-2">
        <a
          href="https://t.me/TEGOTiger"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Telegram"
          className="w-10 h-10 rounded-full bg-card/70 border border-border backdrop-blur-md flex items-center justify-center text-muted-foreground transition-all duration-300 hover:text-primary hover:border-primary/50 hover:bg-primary/10 hover:-translate-y-0.5 hover:shadow-[0_0_20px_-5px_rgba(255,140,0,0.5)]"
        >
          <FaTelegram className="w-4 h-4" />
        </a>
        <a
          href="https://x.com/TegoTheTiger"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X / Twitter"
          className="w-10 h-10 rounded-full bg-card/70 border border-border backdrop-blur-md flex items-center justify-center text-muted-foreground transition-all duration-300 hover:text-primary hover:border-primary/50 hover:bg-primary/10 hover:-translate-y-0.5 hover:shadow-[0_0_20px_-5px_rgba(255,140,0,0.5)]"
        >
          <FaXTwitter className="w-4 h-4" />
        </a>
      </div>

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
                onClick={() => scrollToId("whitepaper")}
                className="px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-bold tracking-wide transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_-5px_rgba(255,140,0,0.6)] active:translate-y-0"
              >
                View Whitepaper
              </button>
              <button
                onClick={() => scrollToId("story")}
                className="px-8 py-4 bg-transparent border border-border text-foreground rounded-2xl font-medium tracking-wide transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-1 active:translate-y-0"
              >
                Read the Story
              </button>
            </div>
            <button
              onClick={() => scrollToId("socials")}
              className="px-8 py-4 bg-transparent border border-border text-foreground rounded-2xl font-medium tracking-wide transition-all duration-300 hover:border-primary/50 hover:bg-primary/5 hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto"
            >
              Join Community
            </button>
          </motion.div>
        </motion.section>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        {/* STORY CAROUSEL */}
        <StorySection />

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

        {/* WHITEPAPER EXPERIENCE */}
        <WhitepaperSection />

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
            <a
              href="https://x.com/TegoTheTiger"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_15px_rgba(255,140,0,0.8)]"
            >
              <FaXTwitter className="w-8 h-8" />
            </a>
            <a
              href="https://t.me/TEGOTiger"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_15px_rgba(255,140,0,0.8)]"
            >
              <FaTelegram className="w-8 h-8" />
            </a>
            <a
              href="#"
              aria-label="Discord (coming soon)"
              className="text-muted-foreground hover:text-primary transition-colors duration-300 hover:drop-shadow-[0_0_15px_rgba(255,140,0,0.8)]"
            >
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
