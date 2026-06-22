import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Target, Users, Shield, Award } from 'lucide-react';
import RevealSection from './RevealSection';
import GoldHoverText from './GoldHoverText';

interface HomeAboutProps {
  setCurrentTab: (tab: string) => void;
}

export default function HomeAbout({ setCurrentTab }: HomeAboutProps) {
  const navigate = useNavigate();
  // Features to display
  const features = [
    { icon: Target, title: 'Our Mission', desc: 'Advancing world understanding, goodwill, and peace through fellowship.' },
    { icon: Users, title: 'Community', desc: 'A global network of 1.4 million neighbors, friends, and leaders.' },
    { icon: Shield, title: 'Integrity', desc: 'We hold ourselves to the highest ethical standards in all we do.' },
    { icon: Award, title: 'Excellence', desc: 'Delivering sustainable, long-term impact in local communities.' },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-slate-900 dark:bg-slate-950 text-white transition-colors duration-300">
      {/* Wonderful animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen" />
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[50%] rounded-full bg-amber-500/20 blur-[100px] mix-blend-screen" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[60%] rounded-full bg-indigo-600/20 blur-[120px] mix-blend-screen" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdHRoIGQ9Ik0gNDAgMCBMIDAgMCAwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30 dark:opacity-20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <div className="space-y-8">
              <GoldHoverText className="space-y-4">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-amber-400 text-sm font-mono tracking-widest uppercase"
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  Who We Are
                </motion.div>
                
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                  Driving Change Through <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-amber-200">
                    Service Above Self
                  </span>
                </h2>
                
                <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                  Rotary Club of RKU is a dynamic chapter dedicated to creating lasting change in our communities and across the globe. We connect passionate individuals with meaningful causes.
                </p>
              </GoldHoverText>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                {features.map((feature, idx) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-white font-bold mb-2">{feature.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
                    </motion.div>
                  )
                })}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { navigate('/about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="mt-6 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm tracking-wide shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all cursor-pointer"
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Right Images / Visuals */}
            <div className="relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, type: 'spring' }}
                className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800&h=600" 
                  alt="Rotary Team Collaboration" 
                  className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl font-extrabold text-amber-400">100+</div>
                      <div className="text-sm font-medium text-slate-200 leading-tight">
                        Active projects<br />transforming lives
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -right-10 w-32 h-32 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 blur-[2px] opacity-80 -z-10 shadow-2xl"
              />
              <motion.div
                animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 blur-[2px] opacity-80 -z-10 shadow-2xl"
              />
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
