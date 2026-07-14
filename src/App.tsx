import React, { useState, useEffect } from "react";
import { 
  Dumbbell, 
  ArrowRight, 
  Flame, 
  Star, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Users, 
  MapPin, 
  Phone, 
  Map, 
  Instagram, 
  X, 
  Sparkles, 
  AlertCircle, 
  ChevronRight, 
  Share2 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface LeadPass {
  id: string;
  fullName: string;
  whatsappNumber: string;
  workoutTime: string;
  createdAt: string;
  expiresAt: string;
}

export default function App() {
  // -------------------------------------------------------------
  // STATE MANAGEMENT
  // -------------------------------------------------------------
  const [phoneInput, setPhoneInput] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  
  const [formData, setFormData] = useState({
    fullName: "",
    whatsappNumber: "",
    workoutTime: "Morning (5:00 AM - 11:00 AM)"
  });

  const [activePass, setActivePass] = useState<LeadPass | null>(null);

  // Load existing pass from localStorage if available
  useEffect(() => {
    try {
      const stored = localStorage.getItem("CreedCulture_Pass");
      if (stored) {
        const pass = JSON.parse(stored);
        setActivePass(pass);
        setIsSubmitted(true);
      }
    } catch (e) {
      console.error("Error loading pass", e);
    }
  }, []);

  // -------------------------------------------------------------
  // HANDLERS
  // -------------------------------------------------------------
  
  // Submit from the quick Hero input block
  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const phoneDigits = phoneInput.trim();
    if (phoneDigits.length !== 10) {
      setErrorMsg("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    // Pre-populate phone number in the modal
    setFormData((prev) => ({
      ...prev,
      whatsappNumber: phoneDigits
    }));

    // Open modal to complete registration
    setIsSubmitted(false);
    setIsModalOpen(true);
  };

  // Submit the registration form inside the Modal
  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const { fullName, whatsappNumber, workoutTime } = formData;

    if (!fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    if (whatsappNumber.trim().length !== 10) {
      setErrorMsg("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    setIsLoading(true);

    // Simulate elite registration pipeline delay
    setTimeout(() => {
      const generatedId = `CCG-${Math.floor(1000 + Math.random() * 9000)}`;
      const now = new Date();
      const expiry = new Date();
      expiry.setDate(now.getDate() + 1); // Expiry tomorrow

      const newPass: LeadPass = {
        id: generatedId,
        fullName: fullName.trim(),
        whatsappNumber: whatsappNumber.trim(),
        workoutTime,
        createdAt: now.toLocaleString(),
        expiresAt: expiry.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric"
        }) + " at 11:30 PM"
      };

      try {
        localStorage.setItem("CreedCulture_Pass", JSON.stringify(newPass));
        setActivePass(newPass);
        setIsSubmitted(true);
        setIsLoading(false);
      } catch (err) {
        setErrorMsg("Failed to store your entry pass. Please try again.");
        setIsLoading(false);
      }
    }, 1200);
  };

  // Reset current pass to claim a fresh one
  const handleResetPass = () => {
    try {
      localStorage.removeItem("CreedCulture_Pass");
      setActivePass(null);
      setIsSubmitted(false);
      setPhoneInput("");
      setFormData({
        fullName: "",
        whatsappNumber: "",
        workoutTime: "Morning (5:00 AM - 11:00 AM)"
      });
    } catch (e) {
      console.error(e);
    }
  };

  const openPassModal = () => {
    setErrorMsg("");
    setIsModalOpen(true);
  };

  return (
    <div id="app-root" className="min-h-screen bg-brand-bg font-sans text-neutral-100 antialiased selection:bg-accent selection:text-black">
      
      {/* 1. Sticky Navbar */}
      <nav id="sticky-navbar" className="sticky top-0 z-50 border-b border-brand-border/60 bg-brand-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          
          {/* Logo Brand */}
          <a id="nav-brand" href="#" className="group flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-gradient-to-br from-accent to-accent-hover p-0.5 shadow-md">
              <div className="flex h-full w-full items-center justify-center rounded-[3px] bg-black">
                <Dumbbell className="h-5 w-5 text-accent transition-transform duration-300 group-hover:rotate-45" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bebas text-2xl tracking-wider text-white sm:text-3xl">
                CREED <span className="text-accent glow-text">CULTURE</span>
              </span>
              <span className="font-mono text-[9px] tracking-widest text-neutral-500 uppercase -mt-1.5">
                Iron Sanctuary • Mumbai
              </span>
            </div>
          </a>

          {/* Nav Links - Center */}
          <div id="nav-links" className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-neutral-400">
            <a href="#features" className="hover:text-accent transition-colors duration-200 uppercase tracking-widest font-bold text-xs">Facility</a>
            <a href="#amenities" className="hover:text-accent transition-colors duration-200 uppercase tracking-widest font-bold text-xs">Equipment</a>
            <a href="#testimonials" className="hover:text-accent transition-colors duration-200 uppercase tracking-widest font-bold text-xs">Testimonials</a>
            <a href="#location" className="hover:text-accent transition-colors duration-200 uppercase tracking-widest font-bold text-xs">Hours & Map</a>
          </div>

          {/* CTA Action - Right */}
          <div id="nav-cta" className="flex items-center gap-3">
            {activePass ? (
              <button 
                id="btn-view-pass"
                onClick={() => { setIsSubmitted(true); setIsModalOpen(true); }}
                className="glow-button flex items-center gap-1.5 rounded bg-gradient-to-r from-accent-hover to-accent px-4 py-2 text-xs font-black uppercase tracking-wider text-black sm:px-5 sm:py-2.5"
              >
                <CheckCircle2 className="h-4 w-4 stroke-[3px]" /> My Pass
              </button>
            ) : (
              <button 
                id="btn-claim-pass"
                onClick={openPassModal}
                className="glow-button rounded bg-gradient-to-r from-accent to-accent-hover px-4 py-2 text-xs font-black uppercase tracking-widest text-black transition-all sm:px-5 sm:py-2.5"
              >
                Claim Free Pass
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* 2. Hero Section */}
      <section id="hero-section" className="relative overflow-hidden border-b border-brand-border bg-black py-20 lg:py-32">
        {/* Ambient Overlay background */}
        <div className="absolute inset-0 z-0 opacity-45">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop" 
            alt="Creed Culture Heavy Iron Sanctuary" 
            className="h-full w-full object-cover object-center filter grayscale contrast-125 brightness-50"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/85 to-brand-bg" />
          <div className="absolute inset-0 bg-radial-at-c from-transparent via-black/45 to-brand-bg" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            
            {/* Banner Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-dark px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-accent backdrop-blur-sm"
            >
              <Flame className="h-3.5 w-3.5 animate-pulse text-accent" />
              VIP Access: 1-Day Free Entry
            </motion.div>

            {/* Massive Heading */}
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 font-bebas text-5xl tracking-wide text-white sm:text-7xl md:text-8xl lg:text-9xl"
            >
              9,000 SQ. FT. OF <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent via-lime-400 to-emerald-500 glow-text">PURE IRON & TRANSFORMATION</span>
            </motion.h1>

            {/* Premium Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-base text-neutral-400 sm:text-lg md:text-xl font-light leading-relaxed"
            >
              Mumbai's premium facility for bodybuilding, functional fitness, and elite personal training. Stop scrolling. <span className="font-semibold text-white">Start growing.</span>
            </motion.p>

            {/* Dynamic CTA Input Block */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto mt-10 max-w-lg"
            >
              {activePass ? (
                <div className="rounded-xl border border-brand-border bg-brand-card/95 p-6 shadow-2xl backdrop-blur-sm">
                  <div className="flex items-center justify-center gap-3 text-accent mb-4">
                    <CheckCircle2 className="h-6 w-6 stroke-[3px]" />
                    <span className="font-bebas text-2xl tracking-wider text-white uppercase">YOU HAVE AN ACTIVE PASS</span>
                  </div>
                  <p className="text-sm text-neutral-400 mb-5 leading-relaxed">
                    Welcome back, <span className="font-bold text-white">{activePass.fullName}</span>! Your VIP admission pass <span className="text-accent font-mono font-bold">{activePass.id}</span> is ready. Show it to reception.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => { setIsSubmitted(true); setIsModalOpen(true); }}
                      className="flex-1 rounded bg-accent py-3 text-sm font-black uppercase tracking-wider text-black hover:bg-accent-hover transition duration-200"
                    >
                      Open Active Pass
                    </button>
                    <button
                      onClick={handleResetPass}
                      className="rounded border border-brand-border bg-transparent px-4 py-3 text-sm font-bold uppercase tracking-wider text-neutral-400 hover:text-white hover:bg-brand-border transition duration-200"
                    >
                      Reset Pass
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleHeroSubmit} className="relative flex flex-col gap-3 rounded-lg p-1.5 sm:flex-row sm:border sm:border-brand-border sm:bg-black/90 sm:backdrop-blur-md shadow-2xl">
                  <div className="relative flex-1">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                      <span className="text-sm font-black text-neutral-500 font-mono">+91</span>
                    </div>
                    <input 
                      type="tel"
                      pattern="[0-9]*"
                      maxLength={10}
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                      placeholder="Enter WhatsApp Number" 
                      className="w-full rounded bg-brand-card/60 py-4 pl-12 pr-4 text-sm font-bold text-white placeholder-neutral-500 outline-none focus:bg-brand-card sm:rounded-none sm:bg-transparent"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="glow-button flex items-center justify-center gap-2 rounded bg-gradient-to-r from-accent to-accent-hover px-6 py-4 text-xs font-black uppercase tracking-widest text-black hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    GET YOUR FREE 1-DAY PASS <ArrowRight className="h-4 w-4 stroke-[2.5px]" />
                  </button>
                </form>
              )}
              {errorMsg && (
                <div className="mt-3 flex items-center justify-center gap-1.5 text-xs font-semibold text-red-500">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{errorMsg}</span>
                </div>
              )}
              <p className="mt-4 text-[10px] text-neutral-500 tracking-widest uppercase font-mono">
                ⚡ No credit card required. Safe & instant 10-second pass activation.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 3. Social Proof Section (Bento Grid) */}
      <section id="social-proof" className="relative z-20 -mt-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-3">
            
            {/* Card 1: Google Rating */}
            <div className="group relative overflow-hidden rounded-xl border border-brand-border bg-brand-card/95 p-6 shadow-2xl transition-all duration-300 hover:border-accent/40 hover:-translate-y-1">
              <div className="absolute top-0 right-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-accent/5 blur-xl group-hover:bg-accent/10" />
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-black border border-brand-border text-accent">
                  <Star className="h-5.5 w-5.5 fill-accent text-accent" />
                </div>
                <span className="font-mono text-xs font-bold text-neutral-500 uppercase">MUMBAI HIGHEST</span>
              </div>
              <h3 className="mt-4 font-bebas text-4xl tracking-wider text-white">4.3★ GOOGLE MAPS</h3>
              <p className="mt-2 text-sm text-neutral-400 font-light leading-relaxed">
                Backed by real Mumbai lifting enthusiasts. Famously reviewed for the raw bodybuilding atmosphere and pristine equipment cleanliness.
              </p>
              <div className="mt-4 flex items-center gap-1 text-accent">
                <Star className="h-4 w-4 fill-accent" />
                <Star className="h-4 w-4 fill-accent" />
                <Star className="h-4 w-4 fill-accent" />
                <Star className="h-4 w-4 fill-accent" />
                <Star className="h-4 w-4 fill-accent" />
                <span className="ml-1.5 text-xs font-mono font-semibold text-neutral-500">Based on 350+ reviews</span>
              </div>
            </div>

            {/* Card 2: Transformations */}
            <div className="group relative overflow-hidden rounded-xl border border-brand-border bg-brand-card/95 p-6 shadow-2xl transition-all duration-300 hover:border-accent/40 hover:-translate-y-1">
              <div className="absolute top-0 right-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-accent/5 blur-xl group-hover:bg-accent/10" />
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-black border border-brand-border text-accent">
                  <TrendingUp className="h-5.5 w-5.5 text-accent" />
                </div>
                <span className="font-mono text-xs font-bold text-neutral-500 uppercase">PROVEN OUTCOMES</span>
              </div>
              <h3 className="mt-4 font-bebas text-4xl tracking-wider text-white">420+ TRANSFORMATIONS</h3>
              <p className="mt-2 text-sm text-neutral-400 font-light leading-relaxed">
                Documented physical overhauls. We specialize in aggressive fat loss, hypertrophy optimization, and competition prep.
              </p>
              <div className="mt-4 flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded bg-accent-dark px-2.5 py-1 text-[10px] font-black tracking-widest text-accent uppercase border border-accent/10">
                  AVERAGE: 12 WEEKS
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-black px-2.5 py-1 text-[10px] font-bold text-neutral-500 font-mono">
                  FAT LOSS & MUSCLE
                </span>
              </div>
            </div>

            {/* Card 3: IFBB Coaches */}
            <div className="group relative overflow-hidden rounded-xl border border-brand-border bg-brand-card/95 p-6 shadow-2xl transition-all duration-300 hover:border-accent/40 hover:-translate-y-1">
              <div className="absolute top-0 right-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-accent/5 blur-xl group-hover:bg-accent/10" />
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-black border border-brand-border text-accent">
                  <Award className="h-5.5 w-5.5 text-accent" />
                </div>
                <span className="font-mono text-xs font-bold text-neutral-500 uppercase">GOLD STANDARD</span>
              </div>
              <h3 className="mt-4 font-bebas text-4xl tracking-wider text-white">ELITE IFBB PRO COACHES</h3>
              <p className="mt-2 text-sm text-neutral-400 font-light leading-relaxed">
                Trained directly under active professional bodybuilders. No superficial "influencer" routines. Pure scientific programming.
              </p>
              <div className="mt-4 flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded bg-accent-dark px-2.5 py-1 text-[10px] font-black tracking-widest text-accent uppercase border border-accent/10">
                  IFBB ACTIVE PROS
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-black px-2.5 py-1 text-[10px] font-bold text-neutral-500 font-mono">
                  HEAVY DUTY
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Facility Features Section */}
      <section id="features" className="py-24 bg-brand-bg relative overflow-hidden">
        
        {/* Subtle decorative grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center">
            <h2 className="font-bebas text-lg tracking-widest text-accent uppercase">The Creed standard</h2>
            <p className="mt-2 font-bebas text-4xl tracking-wider text-white sm:text-6xl uppercase">
              NOT AN ORDINARY HEALTH CLUB. A HARDCORE IRON SANCTUARY.
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-accent" />
            <p className="mx-auto mt-6 max-w-2xl text-sm text-neutral-400 sm:text-base font-light leading-relaxed">
              We took 9,000 sq. ft. in Mumbai and stripped away all the health club gimmicks. Creed Culture is built on premium biomechanics, heavy iron, and zero distractions.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            
            {/* Feature 1 */}
            <div className="rounded-xl border border-brand-border bg-brand-card p-6 flex flex-col justify-between transition-all duration-300 hover:border-accent/30 hover:bg-brand-card-hover">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded bg-accent-dark text-accent mb-6 border border-accent/10">
                  <Dumbbell className="h-6 w-6" />
                </div>
                <h4 className="font-bebas text-2xl tracking-wider text-white uppercase">9,000 SQ. FT. OF SPACE</h4>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed font-light">
                  Spacious industrial layout with high ceilings and heavy-duty rubber flooring. Maximized airflow for extreme high-intensity outputs.
                </p>
              </div>
              <div className="mt-6 border-t border-brand-border pt-4">
                <span className="text-[10px] font-mono tracking-widest text-accent uppercase font-bold">Unrestricted Lifting</span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="rounded-xl border border-brand-border bg-brand-card p-6 flex flex-col justify-between transition-all duration-300 hover:border-accent/30 hover:bg-brand-card-hover">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded bg-accent-dark text-accent mb-6 border border-accent/10">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h4 className="font-bebas text-2xl tracking-wider text-white uppercase">BIOMECHANICALLY PERFECT</h4>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed font-light">
                  Equipment curated from global leaders (Hammer Strength, Arsenal, Watson). Engineered to load target muscles perfectly with zero joint pain.
                </p>
              </div>
              <div className="mt-6 border-t border-brand-border pt-4">
                <span className="text-[10px] font-mono tracking-widest text-accent uppercase font-bold">Maximum Hypertrophy</span>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="rounded-xl border border-brand-border bg-brand-card p-6 flex flex-col justify-between transition-all duration-300 hover:border-accent/30 hover:bg-brand-card-hover">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded bg-accent-dark text-accent mb-6 border border-accent/10">
                  <Users className="h-6 w-6" />
                </div>
                <h4 className="font-bebas text-2xl tracking-wider text-white uppercase">ACTIVE BODYBUILDING COMMUNITY</h4>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed font-light">
                  No toxic attitudes. Surround yourself with active athletes, competitive bodybuilders, and professionals who push your limits daily.
                </p>
              </div>
              <div className="mt-6 border-t border-brand-border pt-4">
                <span className="text-[10px] font-mono tracking-widest text-accent uppercase font-bold">No Soft Training</span>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="rounded-xl border border-brand-border bg-brand-card p-6 flex flex-col justify-between transition-all duration-300 hover:border-accent/30 hover:bg-brand-card-hover">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded bg-accent-dark text-accent mb-6 border border-accent/10">
                  <Clock className="h-6 w-6" />
                </div>
                <h4 className="font-bebas text-2xl tracking-wider text-white uppercase">EXTENDED HOURS</h4>
                <p className="mt-2 text-sm text-neutral-400 leading-relaxed font-light">
                  Open from 5:00 AM to 11:30 PM. Fit elite training sessions perfectly around your professional or corporate schedule.
                </p>
              </div>
              <div className="mt-6 border-t border-brand-border pt-4">
                <span className="text-[10px] font-mono tracking-widest text-accent uppercase font-bold">Zero Excuses</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Equipment & Facilities Section */}
      <section id="amenities" className="py-24 bg-black border-y border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-2xl">
              <h2 className="font-bebas text-lg tracking-widest text-accent uppercase">The Equipment Lineup</h2>
              <p className="mt-2 font-bebas text-4xl tracking-wider text-white sm:text-6xl uppercase">
                THE WORLD'S HIGHEST-RATED GEAR AT YOUR DISPOSAL
              </p>
            </div>
            <div className="mt-6 md:mt-0">
              <button 
                onClick={openPassModal}
                className="glow-button inline-flex items-center gap-2 rounded bg-accent px-6 py-3.5 text-xs font-black uppercase tracking-widest text-black transition-transform hover:scale-105"
              >
                TEST THE MACHINES FOR FREE
              </button>
            </div>
          </div>

          {/* Dynamic Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 border-b border-brand-border pb-4">
            {["all", "strength", "cardio & turf", "recovery"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 rounded text-xs font-extrabold uppercase tracking-wider transition duration-200 ${
                  activeTab === tab 
                    ? "bg-accent text-black" 
                    : "bg-brand-card text-neutral-400 hover:text-white border border-brand-border"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid list of Premium Gear */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            {/* Item 1 */}
            {(activeTab === "all" || activeTab === "strength") && (
              <div className="group overflow-hidden rounded-xl bg-brand-card border border-brand-border transition hover:border-accent/30">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop" 
                    alt="Strength Zone" 
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110 filter brightness-75 contrast-125"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 rounded bg-black/85 px-2.5 py-1 text-[10px] font-mono tracking-wider text-accent uppercase font-bold border border-accent/10">STRENGTH ZONE</span>
                </div>
                <div className="p-6">
                  <h4 className="font-bebas text-2xl tracking-wider text-white">HAMMER STRENGTH SELECT</h4>
                  <p className="mt-1.5 text-sm text-neutral-400 font-light">
                    An impressive row of plate-loaded machines designed for biomechanically flawless isolations, including custom wide-grip chest presses and V-squats.
                  </p>
                  <ul className="mt-4 flex flex-col gap-1.5 text-xs text-neutral-500 font-mono">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> High-impact unilateral tracking</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Isolateral linear leg press</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Item 2 */}
            {(activeTab === "all" || activeTab === "strength") && (
              <div className="group overflow-hidden rounded-xl bg-brand-card border border-brand-border transition hover:border-accent/30">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop" 
                    alt="Dumbbell Rack" 
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110 filter brightness-75 contrast-125"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 rounded bg-black/85 px-2.5 py-1 text-[10px] font-mono tracking-wider text-accent uppercase font-bold border border-accent/10">FREE WEIGHTS</span>
                </div>
                <div className="p-6">
                  <h4 className="font-bebas text-2xl tracking-wider text-white">WATSON DUMBBELLS UP TO 150 LBS</h4>
                  <p className="mt-1.5 text-sm text-neutral-400 font-light">
                    Custom imported Watson dumbbells from the UK. Engineered with fat-grip rotational handles to ensure optimal wrist safety during massive heavy presses.
                  </p>
                  <ul className="mt-4 flex flex-col gap-1.5 text-xs text-neutral-500 font-mono">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Heavy-duty solid steel fabrication</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Fully stocked matching 5-150 lbs rack</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Item 3 */}
            {(activeTab === "all" || activeTab === "cardio & turf") && (
              <div className="group overflow-hidden rounded-xl bg-brand-card border border-brand-border transition hover:border-accent/30">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop" 
                    alt="Cardio Turf" 
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110 filter brightness-75 contrast-125"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 rounded bg-black/85 px-2.5 py-1 text-[10px] font-mono tracking-wider text-accent uppercase font-bold border border-accent/10">CARDIO & TURF</span>
                </div>
                <div className="p-6">
                  <h4 className="font-bebas text-2xl tracking-wider text-white">FUNCTIONAL ASTROTURF ZONE</h4>
                  <p className="mt-1.5 text-sm text-neutral-400 font-light">
                    30-meter high-density turf zone equipped with heavy prowler sleds, medicine balls, custom battle ropes, and modern air assault bikes.
                  </p>
                  <ul className="mt-4 flex flex-col gap-1.5 text-xs text-neutral-500 font-mono">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Heavy push/pull sled tracks</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Concept2 rowing ergs</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Item 4 */}
            {(activeTab === "all" || activeTab === "recovery") && (
              <div className="group overflow-hidden rounded-xl bg-brand-card border border-brand-border transition hover:border-accent/30">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop" 
                    alt="Recovery Area" 
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110 filter brightness-75 contrast-125"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 rounded bg-black/85 px-2.5 py-1 text-[10px] font-mono tracking-wider text-accent uppercase font-bold border border-accent/10">RECOVERY</span>
                </div>
                <div className="p-6">
                  <h4 className="font-bebas text-2xl tracking-wider text-white">STEAM ROOMS & LOCKERS</h4>
                  <p className="mt-1.5 text-sm text-neutral-400 font-light">
                    Premium hot-steam chambers and high-contrast clean luxury showers. Unmatched hygiene and cleanliness standards for post-workout recovery.
                  </p>
                  <ul className="mt-4 flex flex-col gap-1.5 text-xs text-neutral-500 font-mono">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Deep tissue steam sessions</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Private keycard locker security</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Item 5 */}
            {(activeTab === "all" || activeTab === "strength") && (
              <div className="group overflow-hidden rounded-xl bg-brand-card border border-brand-border transition hover:border-accent/30">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=600&auto=format&fit=crop" 
                    alt="Squat Racks" 
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110 filter brightness-75 contrast-125"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 rounded bg-black/85 px-2.5 py-1 text-[10px] font-mono tracking-wider text-accent uppercase font-bold border border-accent/10">POWER CAGES</span>
                </div>
                <div className="p-6">
                  <h4 className="font-bebas text-2xl tracking-wider text-white">4x OLYMPIC POWER CAGES</h4>
                  <p className="mt-1.5 text-sm text-neutral-400 font-light">
                    Fully equipped heavy Olympic power racks with premium Eleiko barbells and high-impact bumper plates. Designed for zero-compromise heavy lifting.
                  </p>
                  <ul className="mt-4 flex flex-col gap-1.5 text-xs text-neutral-500 font-mono">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Multi-angle pull up stations</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Solid oak deadlift platforms</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Item 6 */}
            {(activeTab === "all" || activeTab === "recovery") && (
              <div className="group overflow-hidden rounded-xl bg-brand-card border border-brand-border transition hover:border-accent/30">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=600&auto=format&fit=crop" 
                    alt="Nutrition Cafe" 
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110 filter brightness-75 contrast-125"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-3 left-3 rounded bg-black/85 px-2.5 py-1 text-[10px] font-mono tracking-wider text-accent uppercase font-bold border border-accent/10">FUEL</span>
                </div>
                <div className="p-6">
                  <h4 className="font-bebas text-2xl tracking-wider text-white">THE CREED PREP CAFÉ</h4>
                  <p className="mt-1.5 text-sm text-neutral-400 font-light">
                    An in-house macro-tracked meal and protein shake bar. Perfect for grabbing pre-workout caffeine boosters or post-workout isolate fuel on the go.
                  </p>
                  <ul className="mt-4 flex flex-col gap-1.5 text-xs text-neutral-500 font-mono">
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Freshly weighed custom macro bowls</li>
                    <li className="flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent" /> Pure premium whey isolate shakes</li>
                  </ul>
                </div>
              </div>
            )}

          </div>

        </div>
      </section>

      {/* 6. High-Impact Testimonials */}
      <section id="testimonials" className="py-24 bg-brand-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-bebas text-lg tracking-widest text-accent uppercase">MEMBER VOICES</h2>
            <p className="mt-2 font-bebas text-4xl tracking-wider text-white sm:text-6xl uppercase">
              HEAR FROM THE HEAVY LIFTERS OF MUMBAI
            </p>
            <div className="mx-auto mt-4 h-1 w-20 bg-accent" />
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            
            {/* Testimonial 1 */}
            <div className="rounded-xl border border-brand-border bg-brand-card p-8 flex flex-col justify-between hover:bg-brand-card-hover transition">
              <div>
                <div className="flex gap-1 text-accent mb-6">
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                </div>
                <p className="text-neutral-300 font-light italic leading-relaxed text-sm">
                  "Creed Culture is the only gym in Mumbai that takes actual biomechanics seriously. They have plate-loaded Hammer Strength isolateral presses that you simply cannot find anywhere else in Andheri. The environment is absolutely electric."
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-brand-border pt-6">
                <div className="h-12 w-12 rounded-full bg-black border border-brand-border flex items-center justify-center font-bebas text-xl text-accent">
                  VS
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">Vikram Salvi</h5>
                  <p className="text-xs text-neutral-500 font-mono uppercase">Competitive Lifter • 3 Year Member</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="rounded-xl border border-brand-border bg-brand-card p-8 flex flex-col justify-between hover:bg-brand-card-hover transition">
              <div>
                <div className="flex gap-1 text-accent mb-6">
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                </div>
                <p className="text-neutral-300 font-light italic leading-relaxed text-sm">
                  "I was tired of commercial health clubs playing pop music and complaining about deadlifting noise. Creed is a sanctuary. Real heavy iron, Watson dumbbells, proper platform cages, and coaches who actually compete. Absolute 10/10."
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-brand-border pt-6">
                <div className="h-12 w-12 rounded-full bg-black border border-brand-border flex items-center justify-center font-bebas text-xl text-accent">
                  AM
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">Ananya Mehta</h5>
                  <p className="text-xs text-neutral-500 font-mono uppercase">Powerlifter • 1.5 Year Member</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="rounded-xl border border-brand-border bg-brand-card p-8 flex flex-col justify-between hover:bg-brand-card-hover transition">
              <div>
                <div className="flex gap-1 text-accent mb-6">
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                  <Star className="h-4.5 w-4.5 fill-accent" />
                </div>
                <p className="text-neutral-300 font-light italic leading-relaxed text-sm">
                  "Their coaches literally overhauled my diet and sleep patterns. Dropped 14kg of stubborn fat in under 16 weeks while packing on serious lean muscle tissue. No superficial routines, just heavy duty progressive overload."
                </p>
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-brand-border pt-6">
                <div className="h-12 w-12 rounded-full bg-black border border-brand-border flex items-center justify-center font-bebas text-xl text-accent">
                  RK
                </div>
                <div>
                  <h5 className="font-bold text-white text-sm">Rahul Kher</h5>
                  <p className="text-xs text-neutral-500 font-mono uppercase">IT Executive • 420+ Alumni</p>
                </div>
              </div>
            </div>

          </div>

          {/* Large CTA banner inside section */}
          <div className="mt-16 rounded-2xl border border-accent/25 bg-gradient-to-br from-neutral-950 via-neutral-950 to-brand-card p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 h-40 w-40 translate-x-12 -translate-y-12 rounded-full bg-accent/10 blur-2xl" />
            <h4 className="font-bebas text-3xl sm:text-5xl tracking-wider text-white uppercase">Are you next? Your transformational journey starts here.</h4>
            <p className="mt-4 text-sm sm:text-base text-neutral-400 max-w-xl mx-auto font-light leading-relaxed">
              Don't compromise on low-tier machinery or soft atmospheres. Claim your pass and train with Mumbai's elite.
            </p>
            <div className="mt-8">
              <button 
                onClick={openPassModal}
                className="glow-button inline-flex items-center gap-2 rounded bg-accent px-8 py-4 text-sm font-black uppercase tracking-widest text-black hover:scale-105 active:scale-95 transition-all"
              >
                Claim Your Free Pass Today <ArrowRight className="h-4 w-4 stroke-[2.5px]" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 7. Location & Operating Hours Section */}
      <section id="location" className="py-24 bg-black border-t border-brand-border relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            
            {/* Left: Hours & Address details */}
            <div>
              <h2 className="font-bebas text-lg tracking-widest text-accent uppercase">MUMBAI SANCTUARY</h2>
              <p className="mt-2 font-bebas text-4xl tracking-wider text-white sm:text-6xl uppercase">
                FIND CREED CULTURE GYM
              </p>
              <div className="mt-4 h-1 w-20 bg-accent" />
              
              {/* Address details block */}
              <div className="mt-8 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-brand-card border border-brand-border text-accent">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bebas text-2xl tracking-wider text-white uppercase">Location</h4>
                  <p className="mt-1 text-sm text-neutral-400 font-light leading-relaxed">
                    3rd Floor, Link Plaza Building, Off Link Road, Lokhandwala, Andheri West, Mumbai, Maharashtra 400053
                  </p>
                  <p className="mt-1 text-xs text-accent font-mono uppercase font-semibold">
                    📍 Located right above Starbucks, next to Fame Multiplex
                  </p>
                </div>
              </div>

              {/* Operating Hours block */}
              <div className="mt-8 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-brand-card border border-brand-border text-accent">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bebas text-2xl tracking-wider text-white uppercase">Sanctuary Hours</h4>
                  <div className="mt-2 grid grid-cols-2 gap-4 text-sm font-mono">
                    <div>
                      <span className="block text-xs text-neutral-500 uppercase">Monday - Saturday</span>
                      <span className="font-semibold text-white">5:00 AM - 11:30 PM</span>
                    </div>
                    <div>
                      <span className="block text-xs text-neutral-500 uppercase">Sunday Hours</span>
                      <span className="font-semibold text-accent">8:00 AM - 8:00 PM</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick contact / phone support */}
              <div className="mt-8 flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-brand-card border border-brand-border text-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bebas text-2xl tracking-wider text-white uppercase">Immediate Enquiries</h4>
                  <p className="mt-1 text-sm text-neutral-400 font-light leading-relaxed">
                    Have questions about elite personal coaching or specific equipment lines?
                  </p>
                  <a href="tel:+919876543210" className="mt-1 inline-block text-sm font-bold text-white hover:text-accent font-mono">
                    +91 98765 43210
                  </a>
                </div>
              </div>

            </div>

            {/* Right: Immersive Map Visual & Location Image */}
            <div className="relative rounded-2xl overflow-hidden border border-brand-border bg-brand-card p-2 shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />
              <div className="h-96 w-full rounded-xl overflow-hidden relative">
                {/* Simulated Google map rendering with stylish dark styling, location pin and instructions */}
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" 
                  alt="Creed Culture Lokhandwala" 
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105 filter grayscale contrast-125 brightness-50"
                  referrerPolicy="no-referrer"
                />
                
                {/* Minimalist Map UI */}
                <div className="absolute inset-0 flex flex-col justify-between p-6 z-20">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/80 px-3 py-1 text-[10px] font-mono tracking-widest text-accent uppercase font-bold border border-brand-border">
                      LIVE LOCATION
                    </span>
                    <span className="rounded bg-brand-card p-1 text-neutral-400 hover:text-white transition">
                      <Map className="h-4 w-4" />
                    </span>
                  </div>
                  
                  <div className="mx-auto text-center translate-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent shadow-xl animate-bounce">
                      <Dumbbell className="h-6 w-6 text-black stroke-[2.5px]" />
                    </div>
                    <span className="mt-2 inline-block font-bebas text-2xl tracking-wide text-white bg-black/90 px-4 py-1 rounded border border-brand-border">
                      CREED CULTURE GYM
                    </span>
                  </div>

                  <div className="bg-neutral-950/95 border border-brand-border rounded-lg p-4 backdrop-blur shadow-2xl">
                    <div className="flex justify-between items-center">
                      <div>
                        <h5 className="font-bold text-white text-sm">Andheri West, Mumbai</h5>
                        <p className="text-xs text-neutral-400 font-light mt-0.5">3rd Floor, Link Plaza, Lokhandwala</p>
                      </div>
                      <a 
                        href="https://maps.google.com" 
                        target="_blank" 
                        rel="noreferrer" 
                        className="rounded bg-accent hover:bg-accent-hover transition px-3 py-1.5 text-xs font-black text-black uppercase tracking-wider"
                      >
                        Navigate
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. Modern Footer */}
      <footer className="bg-neutral-950 border-t border-brand-border py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-8 border-b border-brand-border">
            <div>
              <span className="font-bebas text-3xl tracking-wider text-white">
                CREED <span className="text-accent">CULTURE</span>
              </span>
              <p className="mt-2 text-xs text-neutral-500 font-light max-w-sm">
                Elite bodybuilding and heavyweight athletic conditioning space in Mumbai. No gimmicks, pure progressive hypertrophy.
              </p>
            </div>
            
            {/* Socials & Actions */}
            <div className="flex items-center gap-4 text-neutral-400 text-sm">
              <a href="https://instagram.com" className="hover:text-accent transition p-2 bg-brand-card rounded-full border border-brand-border">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-accent transition font-bold text-xs uppercase tracking-widest border border-brand-border bg-brand-card px-4 py-2 rounded">
                Instagram Feed
              </a>
              <button 
                onClick={openPassModal}
                className="glow-button bg-accent hover:bg-accent-hover transition px-4 py-2 text-xs font-black text-black uppercase tracking-widest rounded"
              >
                Claim Free Entry
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-neutral-600 text-[11px] font-mono tracking-widest uppercase">
            <span>© 2026 Creed Culture GYM. All Rights Reserved.</span>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="hover:text-accent">Terms of Use</a>
              <a href="#" className="hover:text-accent">Privacy Protocol</a>
              <a href="#" className="hover:text-accent">Admin Rules</a>
            </div>
          </div>

        </div>
      </footer>


      {/* 9. Lead Capture / Pass Success Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop shadow filter */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-brand-border bg-brand-card p-6 shadow-2xl sm:p-8"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 rounded-full p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-900 transition"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Header Title */}
              {!isSubmitted ? (
                <div>
                  <div className="flex items-center gap-2 text-accent">
                    <Sparkles className="h-5 w-5 text-accent animate-spin" />
                    <span className="font-mono text-xs font-bold uppercase tracking-widest">Creed Entry System</span>
                  </div>
                  <h3 className="mt-2 font-bebas text-3xl tracking-wide text-white uppercase">CLAIM YOUR 1-DAY VIP PASS</h3>
                  <p className="mt-1 text-xs text-neutral-400 font-light leading-normal">
                    Enter your details below. Your custom entry pass with a dynamic QR code will generate instantly.
                  </p>

                  {/* Form fields */}
                  <form onSubmit={handleModalSubmit} className="mt-6 flex flex-col gap-4">
                    
                    {/* Full Name */}
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-neutral-500 uppercase font-bold mb-1.5">
                        Your Full Name
                      </label>
                      <input 
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        placeholder="e.g. Amit Sharma"
                        className="w-full rounded border border-brand-border bg-black/50 px-4 py-3 text-sm font-semibold text-white placeholder-neutral-500 outline-none focus:border-accent focus:bg-black"
                      />
                    </div>

                    {/* WhatsApp Number */}
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-neutral-500 uppercase font-bold mb-1.5">
                        WhatsApp Number
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-xs font-black text-neutral-500 font-mono">
                          +91
                        </span>
                        <input 
                          type="tel"
                          required
                          pattern="[0-9]*"
                          maxLength={10}
                          value={formData.whatsappNumber}
                          onChange={(e) => setFormData({...formData, whatsappNumber: e.target.value.replace(/\D/g, "")})}
                          placeholder="98765 43210"
                          className="w-full rounded border border-brand-border bg-black/50 pl-12 pr-4 py-3 text-sm font-semibold text-white placeholder-neutral-500 outline-none focus:border-accent focus:bg-black font-mono"
                        />
                      </div>
                    </div>

                    {/* Preferred Workout Time */}
                    <div>
                      <label className="block text-[10px] font-mono tracking-wider text-neutral-500 uppercase font-bold mb-1.5">
                        Preferred Workout Time Slot
                      </label>
                      <select 
                        value={formData.workoutTime}
                        onChange={(e) => setFormData({...formData, workoutTime: e.target.value})}
                        className="w-full rounded border border-brand-border bg-black/50 px-4 py-3 text-sm font-semibold text-white outline-none focus:border-accent focus:bg-black"
                      >
                        <option value="Morning (5:00 AM - 11:00 AM)">Morning (5:00 AM - 11:00 AM)</option>
                        <option value="Afternoon (11:00 AM - 4:00 PM)">Afternoon (11:00 AM - 4:00 PM)</option>
                        <option value="Evening (4:00 PM - 11:30 PM)">Evening (4:00 PM - 11:30 PM)</option>
                      </select>
                    </div>

                    {/* Error handling inside form */}
                    {errorMsg && (
                      <div className="flex items-center gap-1.5 rounded bg-red-500/10 p-2.5 text-xs text-red-500 font-semibold border border-red-500/20">
                        <AlertCircle className="h-4 w-4" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="glow-button mt-2 flex items-center justify-center gap-2 rounded bg-gradient-to-r from-accent to-accent-hover py-3.5 text-xs font-black uppercase tracking-widest text-black disabled:opacity-50 transition active:scale-[0.98] cursor-pointer"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          ACTIVATING VIP TICKET...
                        </>
                      ) : (
                        <>
                          ACTIVATE MY FREE VIP PASS <ChevronRight className="h-4 w-4 stroke-[2.5px]" />
                        </>
                      )}
                    </button>

                  </form>
                </div>
              ) : (
                
                // Success State - Beautiful QR Ticket
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 mb-3">
                    <CheckCircle2 className="h-6 w-6 stroke-[2.5px]" />
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-500 uppercase tracking-widest block mb-1">
                    Pass Registration Active
                  </span>
                  <h3 className="font-bebas text-4xl tracking-wide text-white uppercase leading-none">YOUR ENTRY TICKET IS LIVE</h3>
                  <p className="text-xs text-neutral-400 font-light mt-1.5">
                    Show this pass on your phone screen at the front desk of Creed Culture GYM in Mumbai for instant VIP admission.
                  </p>

                  {/* High Fidelity Ticket Visual */}
                  <div className="mt-6 rounded-xl border border-brand-border bg-black/60 p-5 relative overflow-hidden text-left shadow-lg">
                    {/* Background decorations */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-xl" />
                    
                    {/* Ticket Header */}
                    <div className="flex justify-between items-center border-b border-brand-border/80 pb-3 mb-3">
                      <div className="flex items-center gap-1.5">
                        <Dumbbell className="h-4 w-4 text-accent" />
                        <span className="font-bebas text-lg tracking-wider text-white">CREED CULTURE</span>
                      </div>
                      <span className="font-mono text-xs font-black text-black bg-accent px-2.5 py-0.5 rounded">
                        {activePass?.id || "CCG-2918"}
                      </span>
                    </div>

                    {/* Ticket Fields */}
                    <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs mb-4">
                      <div>
                        <span className="block text-[10px] text-neutral-500 font-mono uppercase tracking-wider">ATHLETE</span>
                        <span className="font-bold text-white text-sm truncate block">{activePass?.fullName || "Guest Athlete"}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-neutral-500 font-mono uppercase tracking-wider">WHATSAPP</span>
                        <span className="font-semibold text-neutral-200 font-mono">+91 {activePass?.whatsappNumber || "9876543210"}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-neutral-500 font-mono uppercase tracking-wider">WORKOUT SLOT</span>
                        <span className="font-semibold text-neutral-200 truncate block">{activePass?.workoutTime.split(" ")[0] || "Morning"}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-neutral-500 font-mono uppercase tracking-wider">EXPIRES</span>
                        <span className="font-bold text-accent font-mono">{activePass?.expiresAt.split(",")[0] || "Next Day"}</span>
                      </div>
                    </div>

                    {/* QR Code Container */}
                    <div className="bg-white p-3 rounded-lg flex flex-col items-center justify-center max-w-[140px] mx-auto shadow-inner border border-neutral-200 mt-2">
                      {/* Stylized CSS QR Code Vector */}
                      <svg className="w-28 h-28" viewBox="0 0 100 100" fill="currentColor">
                        {/* QR Outer Boundaries */}
                        <path d="M0 0h30v10H10v20H0V0zm10 10h10v10H10V10zm20 0h10v10H30V10zm20 0h10v20H50V10zm20 0h30v30H90V10H80V0h20v40H70V10zm10 10h10v10H80V20z" className="text-black" />
                        <path d="M0 70h30v30H0V70zm10 10h10v10H10V80zm40 0h10v10H50V80zm20 0h30v20H70V80zm10 10h10v10H80V90z" className="text-black" />
                        <path d="M40 40h20v20H40V40zm10 10h10v10H50V50zm40 10h10v10H90V60z" className="text-black" />
                        {/* Dynamic looking interior blocks */}
                        <rect x="15" y="15" width="5" height="5" className="text-black" />
                        <rect x="75" y="15" width="5" height="5" className="text-black" />
                        <rect x="15" y="75" width="5" height="5" className="text-black" />
                        <rect x="45" y="45" width="5" height="5" className="text-black" />
                        <rect x="55" y="55" width="5" height="5" className="text-black" />
                        <rect x="35" y="25" width="10" height="5" className="text-black" />
                        <rect x="65" y="35" width="5" height="15" className="text-accent" />
                        <rect x="25" y="45" width="15" height="5" className="text-black" />
                        <rect x="5" y="45" width="5" height="5" className="text-accent" />
                        <rect x="45" y="75" width="15" height="10" className="text-accent" />
                        <rect x="80" y="80" width="5" height="5" className="text-black" />
                        <rect x="85" y="75" width="5" height="5" className="text-black" />
                      </svg>
                      <span className="font-mono text-[8px] font-extrabold text-neutral-800 tracking-widest mt-1.5">
                        SCAN CODE AT RECEPTION
                      </span>
                    </div>

                    <div className="text-center mt-3 text-[10px] font-mono text-neutral-500 uppercase tracking-widest">
                      Valid for 1 Entry • Creed Culture Gym Andheri
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex flex-col gap-2">
                    <a 
                      href={`https://wa.me/91${activePass?.whatsappNumber}?text=Hey%20Creed%20Culture!%20I%20just%20claimed%20my%201-Day%20VIP%20Free%20Pass%20with%20ID%20${activePass?.id}.%20Can't%20wait%20to%20train!`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded bg-gradient-to-r from-emerald-600 to-emerald-500 py-3 text-xs font-bold uppercase tracking-wider text-white hover:opacity-90 transition active:scale-[0.98]"
                    >
                      <Share2 className="h-4 w-4" /> Share Pass to WhatsApp
                    </a>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={() => window.print()}
                        className="flex-1 rounded border border-brand-border hover:border-neutral-700 bg-neutral-900 py-2.5 text-xs font-bold uppercase tracking-wider text-neutral-300 hover:text-white transition"
                      >
                        Print Pass
                      </button>
                      <button 
                        onClick={handleResetPass}
                        className="flex-1 rounded border border-red-950 bg-red-950/10 py-2.5 text-xs font-bold uppercase tracking-wider text-red-500 hover:bg-red-950/20 transition"
                      >
                        Reset / New
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
