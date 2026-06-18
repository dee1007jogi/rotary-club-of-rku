import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Mail, Phone, MapPin, Briefcase } from 'lucide-react';

interface Member {
  id: string;
  name: string;
  profession?: string;
  designation?: string;
  joined?: string;
  email: string;
  phone: string;
  address?: string;
  avenue?: string;
  image: string;
}

interface MemberCardProps {
  member: Member;
}

export default function MemberCard({ member }: MemberCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] border border-slate-200/60 dark:border-slate-800/80 flex flex-col md:flex-row overflow-hidden group transition-colors duration-300"
      >
        {/* Left Side - Photo with Holographic Effect */}
        <div 
          className="md:w-2/5 lg:w-1/3 relative h-72 md:h-auto shrink-0 bg-slate-100 dark:bg-slate-800"
          style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/30 via-transparent to-blue-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay pointer-events-none" />
          <img 
            src={member.image} 
            alt={member.name}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent md:bg-gradient-to-r z-[5]" />
          
          {/* Scan line effect */}
          <div className="absolute top-0 left-0 w-full h-2 bg-blue-400/50 blur-[4px] opacity-0 group-hover:opacity-100 group-hover:animate-scan z-20 pointer-events-none" />
        </div>
        
        {/* Right Side - Details with Parallax */}
        <div 
          className="p-8 md:p-10 flex flex-col justify-center flex-grow bg-white/60 dark:bg-slate-900/60 relative z-10"
          style={{ transform: "translateZ(20px)" }}
        >
          <div className="mb-2">
            <div className="flex flex-wrap gap-2 mb-4">
              {member.joined && (
                <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-[10px] sm:text-xs font-bold font-mono uppercase tracking-wider rounded-full shadow-sm border border-blue-100 dark:border-blue-800/50">
                  Member since {member.joined}
                </span>
              )}
              {member.avenue && (
                <span className="inline-block px-3 py-1 bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 text-[10px] sm:text-xs font-bold font-mono uppercase tracking-wider rounded-full shadow-sm border border-amber-100 dark:border-amber-800/50">
                  {member.avenue}
                </span>
              )}
            </div>
            
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-amber-500 transition-all duration-300">
              {member.name}
            </h3>
            
            <div className="flex items-center gap-2 text-amber-600 dark:text-amber-500 font-medium mt-1">
              <Briefcase className="h-4 w-4" />
              <span>{member.profession || member.designation}</span>
            </div>
          </div>
          
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              <Mail className="h-5 w-5 text-slate-400 dark:text-slate-500 shrink-0 group-hover:text-blue-500 transition-colors" />
              <a href={`mailto:${member.email}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-blue-500 hover:after:w-full after:transition-all">
                {member.email}
              </a>
            </div>
            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
              <Phone className="h-5 w-5 text-slate-400 dark:text-slate-500 shrink-0 group-hover:text-blue-500 transition-colors" />
              <a href={`tel:${member.phone}`} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-blue-500 hover:after:w-full after:transition-all">
                {member.phone}
              </a>
            </div>
            {member.address && (
              <div className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                <MapPin className="h-5 w-5 mt-0.5 text-slate-400 dark:text-slate-500 shrink-0 group-hover:text-blue-500 transition-colors" />
                <span>{member.address}</span>
              </div>
            )}
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800/80">
             <button className="text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider flex items-center gap-2 group/btn">
               View Full Profile 
               <span className="transform group-hover/btn:translate-x-2 transition-transform duration-300">→</span>
             </button>
          </div>
          
        </div>
      </motion.div>
    </div>
  );
}
