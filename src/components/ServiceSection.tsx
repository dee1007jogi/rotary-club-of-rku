import React, { useState } from 'react';
import { ROTARY_CAUSES } from '../data';
import * as Icons from 'lucide-react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';

export default function ServiceSection() {
  const [activeCause, setActiveCause] = useState(ROTARY_CAUSES[0].id);

  // Helper to map string to actual Lucide Icon
  const renderIcon = (name: string, className: string) => {
    switch (name) {
      case 'Peace':
        return <Icons.Sparkles className={className} />;
      case 'Stethoscope':
        return <Icons.Stethoscope className={className} />;
      case 'Droplet':
        return <Icons.Droplet className={className} />;
      case 'Heart':
        return <Icons.Heart className={className} />;
      case 'BookOpen':
        return <Icons.BookOpen className={className} />;
      case 'Coins':
        return <Icons.Coins className={className} />;
      case 'Trees':
        return <Icons.Trees className={className} />;
      default:
        return <Icons.Globe className={className} />;
    }
  };

  const selectedCause = ROTARY_CAUSES.find(c => c.id === activeCause) || ROTARY_CAUSES[0];

  return (
    <div id="service-causes-section" className="space-y-0 text-slate-850 dark:text-slate-100 animate-fade-in">

      {/* Full-width premium Page Hero */}
      <PageHero
        title="Areas of Focus"
        badge="Rotary Core Causes"
        description="Rotary International concentrates service efforts in seven specific areas to support global stability and human potential. Here is how we address them at RKU."
        iconName="Heart"
        bgImage="assets/Gemini_Generated_Image_wn0m0gwn0m0gwn0m (1).png"
      />

      <div className="bg-white dark:bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="space-y-12">

            {/* Interactive layouts */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* Navigation panel */}
              <div className="lg:col-span-5 space-y-2">
                {ROTARY_CAUSES.map((cause) => (
                  <button
                    key={cause.id}
                    onClick={() => setActiveCause(cause.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer min-h-[64px] ${activeCause === cause.id
                      ? 'bg-blue-900 border-blue-950 text-white shadow-md shadow-blue-900/10 dark:bg-blue-600/20 dark:border-blue-500/30'
                      : 'bg-slate-50 border-slate-200/60 hover:border-slate-350 text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:border-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                  >
                    <div className={`p-2.5 rounded-xl shrink-0 ${activeCause === cause.id
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-white text-blue-700 dark:bg-slate-850 dark:text-blue-400 border border-slate-200/50 dark:border-slate-800/80 shadow-sm'
                      }`}>
                      {renderIcon(cause.iconName, "h-5 w-5")}
                    </div>
                    <div className="text-sm font-bold tracking-tight">
                      {cause.title}
                    </div>
                  </button>
                ))}
              </div>

              {/* Informational display pane */}
              <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900/60 p-6 md:p-8 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 hover:shadow-sm transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-400 p-3 rounded-2xl w-fit">
                    {renderIcon(selectedCause.iconName, "h-7 w-7")}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">Rotary International Standard</span>
                    <h3 className="font-sans text-xl md:text-2xl font-extrabold text-slate-950 dark:text-white">
                      {selectedCause.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-6 space-y-6">
                  <div className="space-y-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 font-mono">The Challenge & Purpose</h4>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                      {selectedCause.description}
                    </p>
                  </div>

                  {/* Local footprint stories */}
                  {selectedCause.localStory && (
                    <div className="border-t border-slate-200 dark:border-slate-800 pt-5 space-y-2">
                      <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-blue-800 dark:text-blue-400 uppercase">
                        <Icons.Sparkles className="h-4 w-4 text-amber-500" />
                        <span>How We Solved It Local: RKU Impact</span>
                      </div>
                      <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 shadow-sm">
                        <p className="text-slate-800 dark:text-slate-200 text-sm italic font-medium leading-relaxed">
                          "{selectedCause.localStory}"
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-medium text-slate-400 font-mono">
                  <span>District 3060 Coordinates</span>
                  <span className="text-amber-500">● Vetted Campaign</span>
                </div>
              </div>

            </div>

          </RevealSection>
        </div>
      </div>
    </div>
  );
}
