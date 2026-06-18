import React from 'react';
import * as Icons from 'lucide-react';

interface PageHeroProps {
  title: string;
  badge: string;
  description: string;
  iconName?: keyof typeof Icons;
  gradientFrom?: string; // Tailwind classes e.g. 'from-blue-600'
  gradientTo?: string; // Tailwind classes e.g. 'to-indigo-900'
  bgImage?: string; // Optional direct override background image URL
}

const getBackgroundImage = (title: string, customBg?: string) => {
  if (customBg) return customBg;
  const t = title.toLowerCase();

  // 1. About Us
  if (t.includes('about')) {
    return "assets/Gemini_Generated_Image_245ap2245ap2245a (1).png";
  }
  // 2. Our Projects
  if (t.includes('project')) {
    return "assets/Gemini_Generated_Image_x35d41x35d41x35d (1).png";
  }
  // 3. Areas of Focus (Our Causes)
  if (t.includes('areas of focus') || t.includes('cause')) {
    return "assets/Gemini_Generated_Image_5ax72l5ax72l5ax7 (1).png";
  }
  // 4. Get Involved / Youth Services
  if (t.includes('youth') || t.includes('program') || t.includes('involved')) {
    return "assets/Gemini_Generated_Image_cc6r5zcc6r5zcc6r (1).png";
  }
  // 5. Membership Application
  if (t.includes('membership') || t.includes('join')) {
    return "assets/Gemini_Generated_Image_dnemyldnemyldnem (1).png";
  }
  // 6. Event Registration
  if (t.includes('event registration')) {
    return "assets/Gemini_Generated_Image_gu1hmagu1hmagu1h (1).png";
  }
  // 7. Support / Donations
  if (t.includes('support') || t.includes('donation')) {
    return "assets/Gemini_Generated_Image_tl4itttl4itttl4i.png";
  }
  // 8. Media & Gallery
  if (t.includes('gallery') || t.includes('media')) {
    return "assets/Gemini_Generated_Image_wn0m0gwn0m0gwn0m (1).png";
  }
  // 9. Contact Us
  if (t.includes('contact')) {
    return "assets/Gemini_Generated_Image_x35d41x35d41x35d (1).png";
  }
  // 10. Members Directory
  if (t === 'members') {
    return "assets/Gemini_Generated_Image_gu1hmagu1hmagu1h (1).png";
  }
  // 11. Board of Directors
  if (t.includes('board')) {
    return "assets/board_directors.png";
  }

  // Default fallback
  return "assets/Gemini_Generated_Image_245ap2245ap2245a (1).png";
};

export default function PageHero({
  title,
  badge,
  description,
  iconName = 'Compass',
  bgImage
}: PageHeroProps) {
  const IconComponent = Icons[iconName] ? Icons[iconName] : Icons.Compass;
  const computedBg = getBackgroundImage(title, bgImage);

  return (
    <div
      id={`page-hero-${title.toLowerCase().replace(/\s+/g, '-')}`}
      className="relative w-full overflow-hidden bg-slate-900 text-white border-b border-slate-800 py-16 md:py-24 transition-all duration-300"
    >

      {/* 1. Highly stylized background image overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={computedBg}
          alt={title}
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${title === 'Our Members' || title.toLowerCase().includes('contact') ? 'object-top' : 'object-center'
            } opacity-30 dark:opacity-20 transition-transform duration-700 ease-out scale-102 hover:scale-105`}
        />
        {/* Advanced gradient overlays for pristine legibility under any theme context */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
      </div>

      {/* 2. Absolute Decorative Blueprint Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="page-hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#page-hero-grid)" />
        </svg>
      </div>

      {/* 3. Radiant spot colors for luxurious contrast (Gold / Blue) */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none z-0 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 translate-y-1/3 translate-x-1/2 w-72 h-72 rounded-full bg-amber-500/15 blur-3xl pointer-events-none z-0" />

      {/* 4. Elegant Main Content layout container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8 animate-fade-in">

        <div className="max-w-3xl space-y-5 text-center md:text-left">

          {/* Badge & Breadcrumb aspect ratio with subtle glassmorphism */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-300 rounded-full text-xs font-semibold font-mono tracking-wider uppercase backdrop-blur-md">
            {React.createElement(IconComponent as React.FC<any>, { className: "h-3.5 w-3.5 text-amber-400 shrink-0" })}
            <span>{badge}</span>
          </div>

          {/* Primary page title styled with high legibility, heavy font weight & deep contrast */}
          <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            {title.includes('Rotary') ? (
              <span>{title}</span>
            ) : (
              <span>{title} — <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-amber-400">Action</span></span>
            )}
          </h1>

          {/* Core high-readability description of the channel section */}
          <p className="font-sans text-sm sm:text-base md:text-lg text-slate-350 leading-relaxed max-w-2xl drop-shadow-sm font-medium">
            {description}
          </p>

        </div>

        {/* Floating graphical container badge to add solid visual balance on large viewports */}
        <div className="hidden md:flex shrink-0 p-6 bg-slate-950/80 border border-slate-800/80 rounded-3xl shadow-2xl relative group backdrop-blur-lg">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-amber-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
          {React.createElement(IconComponent as React.FC<any>, { className: "h-14 w-14 text-blue-400 group-hover:text-amber-400 group-hover:scale-110 transition-all duration-350 relative z-10" })}
        </div>

      </div>

    </div>
  );
}
