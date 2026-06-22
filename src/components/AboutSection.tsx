import React, { useState, useRef } from 'react';
import { CLUB_INFO, FOUR_WAY_TEST, LEADERSHIP_TEAMS, TEAM_YEARS } from '../data';
import { MapPin, Calendar, Award, ShieldCheck, Mail, Phone, ExternalLink, Users, Briefcase, Trophy, ArrowRight } from 'lucide-react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'motion/react';
import CountUp from 'react-countup';

function StatCard({ number, label, icon: Icon, delay = 0 }: { number: string, label: string, icon: React.ElementType, delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
    
    ref.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    ref.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const numValue = parseInt(number.replace(/\D/g, '')) || 0;
  const suffixValue = number.replace(/[0-9]/g, '');

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="stat-card p-6 flex flex-col items-center justify-center text-center cursor-pointer min-h-[160px] border border-white/10 dark:border-white/5 shadow-2xl bg-white/5 dark:bg-slate-900/40 rounded-2xl"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ scale: 1.05 }}
    >
      <Icon className="h-8 w-8 text-amber-500 mb-3 opacity-90" />
      <span className="text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
        <CountUp end={numValue} suffix={suffixValue} duration={2.5} enableScrollSpy scrollSpyOnce />
      </span>
      <span className="text-xs text-slate-500 dark:text-slate-300 uppercase tracking-widest mt-2 font-bold">{label}</span>
    </motion.div>
  );
}

export default function AboutSection() {
  const [selectedYear, setSelectedYear] = useState(TEAM_YEARS[0]);

  return (
    <div id="about-us-page" className="space-y-0 text-slate-850 dark:text-slate-100 animate-fade-in">
      
      {/* Full-width premium Page Hero */}
      <PageHero
        title="About Rotary Kengeri Upanagara"
        badge="District 3191 • Bangalore"
        description="Chartered under the auspices of Rotary International District 3191, our club bridges academic excellence with real-world, localized community welfare drives across the community."
        iconName="Award"
      />

      <div className="bg-white dark:bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16 relative">
            
            {/* Background Particles Area */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30 blur-sm">
               <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
               <div className="absolute top-0 right-20 w-32 h-32 bg-amber-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
               <div className="absolute -bottom-8 left-20 w-32 h-32 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
            </div>

            {/* Left Panel (Glassmorphism) */}
            <motion.div 
              className="lg:col-span-5 glass-panel p-8 md:p-10 z-10 flex flex-col justify-center"
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 60, damping: 15 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                Our Journey of <br className="hidden md:block"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-amber-500">Service Above Self</span>
              </h2>
              
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed mb-6 font-medium">
                <p>
                  Rotary Kengeri Upanagara is a vibrant and service-oriented Rotary club under Rotary International District 3191, proudly serving the community since its charter in 1996 (Club ID: 31284). Guided by Rotary's motto, "Service Above Self," our members are committed to creating a positive impact through initiatives in healthcare, education, environmental sustainability, youth development, women empowerment, and community welfare.
                </p>
                <p>
                  As part of a global network of over 1.5 million Rotarians across the world, we provide opportunities for leadership development, fellowship, professional networking, and meaningful community service. Through innovative projects, family-oriented activities, and collaborative partnerships, Rotary Kengeri Upanagara continues to build stronger communities and inspire lasting change.
                </p>
              </div>

              <div className="bg-white/40 dark:bg-slate-950/40 p-4 rounded-xl border border-white/50 dark:border-slate-800/50 mb-8 backdrop-blur-md">
                <h3 className="font-bold text-amber-600 dark:text-amber-500 mb-2">Presidential Motto</h3>
                <p className="text-sm md:text-base text-slate-800 dark:text-slate-200 leading-relaxed italic font-bold">
                  "Stronger Membership • Stronger Fellowship • Stronger Rotary"
                </p>
              </div>

              <button className="btn-holographic self-start bg-blue-600 text-white px-6 py-3 rounded-full font-bold uppercase tracking-wide text-xs flex items-center gap-2 hover:bg-blue-700 transition shadow-lg">
                View Our Projects <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            {/* Right Panel (Stats Grid & Philosophy) */}
            <div className="lg:col-span-7 z-10 flex flex-col gap-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 items-center">
                <StatCard number="150+" label="Projects Delivered" icon={Briefcase} delay={0.2} />
                <StatCard number="6+" label="Years of Impact" icon={Trophy} delay={0.4} />
                <StatCard number="40+" label="Active Members" icon={Users} delay={0.6} />
              </div>
            
              {/* 4-Way Test */}
              <div className="bg-gradient-to-br from-blue-900/10 via-indigo-900/5 to-amber-900/10 dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 p-6 md:p-8 rounded-3xl border border-blue-100/80 dark:border-slate-800/80">
                <div className="flex items-center gap-2 mb-4">
                  <ShieldCheck className="h-6 w-6 text-amber-500" />
                  <span className="font-mono text-xs font-extrabold tracking-widest text-amber-500 uppercase">Rotary Philosophy</span>
                </div>
                <h3 className="font-sans text-xl md:text-2xl font-bold text-slate-950 dark:text-white">
                  {FOUR_WAY_TEST.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm mt-1 mb-6">
                  {FOUR_WAY_TEST.description}
                </p>
                <motion.div 
                  className="space-y-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
                >
                  {FOUR_WAY_TEST.steps.map((step) => (
                    <motion.div
                      key={step.num}
                      variants={{
                        hidden: { opacity: 0, x: -20 },
                        visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100 } }
                      }}
                      className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm"
                    >
                      <div className={`font-mono text-sm md:text-base font-bold h-8 w-8 shrink-0 flex items-center justify-center rounded-lg border-2 ${step.color} text-slate-800 dark:text-slate-200`}>
                        {step.num}
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {step.text}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
            
          </div>

            {/* Vision Section */}
            <div className="bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-800 mt-10 shadow-sm text-white">
              <div className="mb-6">
                <h3 className="font-sans text-xl md:text-2xl font-bold text-white">
                  Vision Statement – Rotary Kengeri Upanagara (Rotary Year 2026–27)
                </h3>
                <p className="text-slate-300 text-sm md:text-base mt-3 italic font-medium leading-relaxed">
                  "As Rotary Kengeri Upanagara celebrates its 30th year of service, our vision is to build a vibrant, sustainable, and future-ready club by strengthening membership, enhancing fellowship, and developing the next generation of Rotary leaders. Through active member engagement, meaningful service projects, leadership opportunities, and a strong Club Service Avenue, we aspire to create a dynamic Rotary family that inspires service, empowers communities, and leaves a lasting legacy for future generations."
                </p>
              </div>
              <div className="mb-8">
                <h4 className="font-bold text-amber-500 text-lg">Vision Theme</h4>
                <p className="text-slate-200 font-bold mt-1">
                  "30 Years of Service – Building Leaders, Strengthening Membership, Creating Lasting Impact."
                </p>
              </div>

              <h4 className="font-sans text-lg font-bold text-white mb-4">Key Vision Pillars</h4>
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
              >
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-700 hover:-translate-y-1 hover:shadow-md transition-all">
                  <h5 className="font-bold text-blue-400 mb-2 flex items-center gap-2">
                    <Users className="w-5 h-5" /> Membership Growth & Retention
                  </h5>
                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                    <li>Build a strong and diverse membership base.</li>
                    <li>Focus on member engagement, retention, and satisfaction.</li>
                  </ul>
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-700 hover:-translate-y-1 hover:shadow-md transition-all">
                  <h5 className="font-bold text-blue-400 mb-2 flex items-center gap-2">
                    <Trophy className="w-5 h-5" /> Leadership Development
                  </h5>
                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                    <li>Create opportunities for every member to learn, lead, and grow.</li>
                    <li>Develop future club leaders through responsibilities and mentoring.</li>
                  </ul>
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-700 hover:-translate-y-1 hover:shadow-md transition-all">
                  <h5 className="font-bold text-blue-400 mb-2 flex items-center gap-2">
                    <Briefcase className="w-5 h-5" /> Strong Club Service
                  </h5>
                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                    <li>Strengthen fellowship, family participation, and member involvement.</li>
                    <li>Build a vibrant and inclusive Rotary culture.</li>
                  </ul>
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-700 hover:-translate-y-1 hover:shadow-md transition-all">
                  <h5 className="font-bold text-blue-400 mb-2 flex items-center gap-2">
                    <Award className="w-5 h-5" /> Meaningful Community Impact
                  </h5>
                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                    <li>Execute sustainable service projects in health, environment, education, and community development.</li>
                  </ul>
                </motion.div>
                <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-700 md:col-span-2 hover:-translate-y-1 hover:shadow-md transition-all">
                  <h5 className="font-bold text-blue-400 mb-2 flex items-center gap-2">
                    <Award className="w-5 h-5" /> Legacy of 30 Years
                  </h5>
                  <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                    <li>Celebrate the club's rich history while preparing the foundation for the next generation of Rotary leadership and service.</li>
                  </ul>
                </motion.div>
              </motion.div>
            </div>

        </div>
      </div>

      {/* 3. Leadership Dropdown (Interactive JS selection) */}
      <div className="bg-slate-50 dark:bg-slate-900 py-16 border-t border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="relative overflow-hidden bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50/50 via-slate-50 to-indigo-100/40 dark:from-slate-900/80 dark:via-slate-950 dark:to-slate-950/70 py-16 px-6 md:px-10 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl shadow-sm">
            {/* Subtle decorative grid background */}
            <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="leaders-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-blue-500/10 dark:text-blue-400/10" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#leaders-grid)" />
              </svg>
            </div>

            {/* Brand Ambient Glows */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-blue-500/10 dark:bg-blue-600/5 blur-3xl pointer-events-none" />
            <div className="absolute top-1/3 right-1/4 -translate-y-1/2 translate-x-1/2 w-64 h-64 rounded-full bg-amber-500/10 dark:bg-amber-500/5 blur-3xl pointer-events-none" />

            <div id="leadership-section" className="relative z-10">
              <div className="text-center md:flex md:justify-between md:items-center max-w-5xl mx-auto mb-10">
                <div className="text-left">
                  <h3 className="font-sans text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    Our Leadership Team
                  </h3>
                  <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    Experienced professionals guiding the club’s development over the years.
                  </p>
                </div>
                
                {/* Custom Dropdown Selector */}
                <div className="mt-4 md:mt-0 flex items-center gap-3">
                  <label htmlFor="team-year-select" className="text-xs md:text-sm font-semibold text-slate-500 dark:text-slate-400">
                    Select Yearwise Team:
                  </label>
                  <select
                    id="team-year-select"
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 text-slate-800 dark:text-white px-4 py-2 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus-border-transparent outline-none cursor-pointer shadow-sm"
                  >
                    {TEAM_YEARS.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Dynamic Display of leadership roster */}
              <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                <AnimatePresence mode="popLayout">
                  {LEADERSHIP_TEAMS[selectedYear]?.map((member) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.8, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -20 }}
                      transition={{ type: "spring", stiffness: 100, damping: 15 }}
                      key={member.id}
                      className="bg-slate-50 dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 flex flex-col items-center text-center shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-blue-500/30 dark:hover:border-blue-400/30 transition-all duration-300 backdrop-blur-md group"
                    >
                      <div className="relative mb-4">
                      <img
                        src={member.image || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=256&h=256"}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 rounded-full object-cover border-2 border-blue-500/20 group-hover:border-blue-500/50 transition-all duration-300"
                      />
                      <span className="absolute -bottom-1 -right-1 bg-amber-500 text-white flex items-center justify-center w-5 h-5 rounded-full text-[9px] shadow-sm transform group-hover:scale-110 transition-transform duration-300 select-none">
                        ★
                      </span>
                    </div>
                    <span className="text-xs font-mono font-bold tracking-wider text-amber-600 dark:text-amber-400 uppercase">
                      {member.role}
                    </span>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base mt-1">
                      {member.name}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Rotary term: {selectedYear}</p>
                    
                    {/* Optional contacts */}
                    {(member.email || member.phone) && (
                      <div className="mt-4 pt-3 border-t border-slate-200/50 dark:border-slate-800/50 w-full flex justify-center gap-3">
                        {member.email && (
                          <a href={`mailto:${member.email}`} className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer transition-colors duration-200">
                            <Mail className="h-4 w-4" />
                          </a>
                        )}
                        {member.phone && (
                          <a href={`tel:${member.phone}`} className="text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer transition-colors duration-200">
                            <Phone className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </RevealSection>
        </div>
      </div>

      {/* 4. Meetings, Location, Map */}
      <div className="bg-white dark:bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-200/60 dark:border-slate-800/60 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Info detail */}
            <div className="lg:col-span-5 space-y-6">
              <h3 className="font-sans text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                Visit Our Meetings
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs md:text-sm leading-relaxed">
                Guests and visiting Rotarians are always welcome to join us. We convene weekly to review active community campaigns, host guest lecturers, and expand project targets.
              </p>

              <div className="space-y-4 text-xs md:text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-950/80 rounded-xl text-blue-700 dark:text-blue-400 shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200">Meeting Location</h4>
                    <p className="text-slate-500 dark:text-slate-400">{CLUB_INFO.meetingLocation}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-amber-100 dark:bg-amber-950/80 rounded-xl text-amber-700 dark:text-amber-400 shrink-0">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200">Timing</h4>
                    <p className="text-slate-500 dark:text-slate-400">{CLUB_INFO.meetingTime}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-950/80 rounded-xl text-emerald-700 dark:text-emerald-400 shrink-0">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-slate-200">District Details</h4>
                    <p className="text-slate-500 dark:text-slate-400">{CLUB_INFO.district} • Zone 4 • Club Charter {CLUB_INFO.charterNo}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps iframe map */}
            <div className="lg:col-span-7 h-64 md:h-80 w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <iframe
                src={CLUB_INFO.gmapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="RK University Map location"
                id="gmap-embed-frame"
              />
            </div>

          </RevealSection>
        </div>
      </div>

    </div>
  );
}
