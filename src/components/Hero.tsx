import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  setCurrentTab: (tab: string) => void;
}

export default function Hero({ setCurrentTab }: HeroProps) {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 100 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Background shifts slightly (same direction)
  const bgX = useTransform(smoothX, [-0.5, 0.5], ["-2%", "2%"]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], ["-2%", "2%"]);

  // Midground geometric/light orbs shift more
  const midX = useTransform(smoothX, [-0.5, 0.5], ["-8%", "8%"]);
  const midY = useTransform(smoothY, [-0.5, 0.5], ["-8%", "8%"]);

  // Foreground text shifts opposite to mouse (lens effect)
  const fgX = useTransform(smoothX, [-0.5, 0.5], ["2%", "-2%"]);
  const fgY = useTransform(smoothY, [-0.5, 0.5], ["2%", "-2%"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="club-hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-slate-900 text-white py-20 lg:py-32"
    >
      {/* Layer 1: Background */}
      <motion.div style={{ x: bgX, y: bgY, scale: 1.1 }} className="absolute -inset-10 z-0 overflow-hidden pointer-events-none">
        <img
          src="assets/Gemini_Generated_Image_371cx7371cx7371c (1).png"
          alt="Rotary Hero"
          className="bg-breath w-full h-full object-cover object-center opacity-50 scale-105"
        />
        {/* Left-to-Right gradient for text readability and right-side image clarity */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
        {/* Bottom fade so it blends into the next section */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-900 to-transparent" />
      </motion.div>

      {/* Layer 2: Midground Orbs / Particles */}
      <motion.div style={{ x: midX, y: midY }} className="absolute -inset-10 z-0 pointer-events-none flex justify-end items-start overflow-hidden">
        <div className="w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/3" />
      </motion.div>

      {/* Layer 3: Foreground Content */}
      <motion.div style={{ x: fgX, y: fgY }} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="max-w-3xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.2 }
            }
          }}
        >

          {/* Badge */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { type: 'spring' } } }}
            className="inline-flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-300 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wide uppercase mb-6 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            Rotary District 3091 • Bangalore Chapter
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 30, filter: 'blur(10px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: 'easeOut' } } }}
            className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
          >
            Welcome to <span className="text-gradient-animated text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-amber-400">Rotary Kengeri Upanagara</span>
          </motion.h1>

          <motion.h2
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="font-sans text-xl sm:text-2xl font-semibold text-slate-200 mt-4 tracking-tight"
          >
            Rotary Kengeri Upanagara — Serving Bangalore & Beyond
          </motion.h2>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
          >
            Rotary Kengeri Upanagara is a vibrant and service-oriented Rotary club under Rotary International District 3191, proudly serving the community since its charter in 1996 (Club ID: 31284).
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1, transition: { type: 'spring', bounce: 0.4 } } }}
            className="mt-8 flex flex-wrap gap-4 items-center"
          >
            <button
              onClick={() => { navigate('/registration'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="btn-holographic bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition duration-200 flex items-center gap-2 cursor-pointer h-12"
            >
              Join Us <ArrowRight className="h-4 w-4" />
            </button>

            <button
              onClick={() => { navigate('/projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="btn-pulse-aura bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl transition duration-200 cursor-pointer h-12"
            >
              Our Impact
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
