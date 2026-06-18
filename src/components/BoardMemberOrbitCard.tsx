import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, ArrowUpRight, Linkedin, Mail } from 'lucide-react';

interface Member {
  id: string;
  name: string;
  designation?: string;
  avenue?: string;
  image: string;
}

export default function BoardMemberOrbitCard({ member }: { member: Member }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D rotation effect state
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (-10 to 10 degrees)
    const rotateXValue = ((y - centerY) / centerY) * -10;
    const rotateYValue = ((x - centerX) / centerX) * 10;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div className="perspective-[1500px] w-full">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative w-full h-[450px] rounded-3xl overflow-hidden group bg-slate-100 dark:bg-slate-900 shadow-xl hover:shadow-2xl hover:shadow-blue-900/20 transition-shadow duration-500 transform-gpu cursor-pointer border border-slate-200/50 dark:border-slate-800"
      >
        {/* Full Cover Image */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={member.image}
            alt={member.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
          />
        </div>

        {/* Dynamic Vignette & Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/40 to-transparent mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Top Floating Badge (Avenue) */}
        {member.avenue && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-5 right-5 backdrop-blur-md bg-white/10 border border-white/20 px-3 py-1.5 rounded-full z-20 shadow-lg"
          >
            <span className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-widest">
              {member.avenue}
            </span>
          </motion.div>
        )}

        {/* Holographic Border Glow on Hover */}
        <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/20 dark:group-hover:border-white/10 pointer-events-none transition-colors duration-500 z-30" />

        {/* Content Glass Panel - Bottom */}
        <div className="absolute bottom-0 left-0 w-full p-6 z-20 flex flex-col justify-end translate-y-6 group-hover:translate-y-0 transition-transform duration-500 ease-out">
          
          {/* Main Info */}
          <div className="space-y-1 transform transition-all duration-500">
            <h3 className="text-2xl font-extrabold text-white tracking-tight drop-shadow-md">
              {member.name}
            </h3>
            
            <div className="flex items-center gap-2">
              <div className="bg-amber-500 w-1.5 h-1.5 rounded-full animate-pulse" />
              <p className="text-sm font-bold text-blue-200 uppercase tracking-wider font-mono">
                {member.designation}
              </p>
            </div>
          </div>

          {/* Hidden Action Bar that slides up */}
          <motion.div 
            className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100"
          >
            <div className="flex gap-3">
              <button className="p-2.5 rounded-xl bg-white/10 hover:bg-white/25 border border-white/10 text-white backdrop-blur-sm transition-colors">
                <Linkedin className="w-4 h-4" />
              </button>
              <button className="p-2.5 rounded-xl bg-white/10 hover:bg-white/25 border border-white/10 text-white backdrop-blur-sm transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>

            <button className="flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider group/btn">
              View Profile
              <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </button>
          </motion.div>
          
        </div>
        
      </motion.div>
    </div>
  );
}
