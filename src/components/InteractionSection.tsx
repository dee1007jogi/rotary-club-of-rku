import React from 'react';
import { useNavigate } from 'react-router-dom';
import { UPCOMING_EVENTS } from '../data';
import { Calendar, Users, Briefcase, Award, ArrowRight, HeartHandshake, MapPin, Clock } from 'lucide-react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';

interface InteractionSectionProps {
  setCurrentTab: (tab: string) => void;
  setPreselectedInterest?: (interest: 'membership' | 'volunteer' | 'event', eventName?: string) => void;
}

export default function InteractionSection({ setCurrentTab, setPreselectedInterest }: InteractionSectionProps) {
  const navigate = useNavigate();
  
  const pathways = [
    {
      id: 'path-1',
      title: 'Rotary Club of RKU',
      target: 'Professionals & Executives',
      description: 'The flagship chapter for working adults, business proprietors, and academic faculty to network and coordinate substantial grants.',
      color: 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400',
    },
    {
      id: 'path-2',
      title: 'Rotaract RKU',
      target: 'Young Adults (Ages 18-30)',
      description: 'Our dynamic university chapter where collegiate student leaders explore professional development and organize campus charity events.',
      color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400',
    },
    {
      id: 'path-3',
      title: 'Interact Club',
      target: 'Youth (Ages 12-18)',
      description: 'Bridging high-school students to build local goodwill, develop public-speaking skills, and appreciate international community efforts.',
      color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400',
    },
  ];

  const benefits = [
    {
      title: 'Professional Networking',
      desc: 'Build deep bonds with local civic, governmental, and commercial authorities in Rajkot.',
      icon: Briefcase,
    },
    {
      title: 'Leadership Mentorship',
      desc: 'Refine public speaking, project oversight, and financial management skills.',
      icon: Award,
    },
    {
      title: 'Hands-on Giving Back',
      desc: 'Formulate projects with absolute clarity and volunteer directly in underprivileged areas.',
      icon: HeartHandshake,
    },
    {
      title: 'Global Travel & Fellowships',
      desc: 'Attend state and international assemblies and get welcomed by 46,000+ global clubs.',
      icon: Users,
    },
  ];

  const handleRSVP = (eventName: string) => {
    if (setPreselectedInterest) {
      setPreselectedInterest('event', eventName);
    }
    navigate('/registration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleVolunteerInquiry = () => {
    if (setPreselectedInterest) {
      setPreselectedInterest('volunteer');
    }
    navigate('/registration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="get-involved-page" className="space-y-0 text-slate-850 dark:text-slate-100 animate-fade-in">
      
      {/* Full-width premium Page Hero */}
      <PageHero
        title="Get Involved"
        badge="How to Join & Take Action"
        description="Rotary is always seeking dedicated, civic-minded change-makers. Whether you are a professional, a university student, or a high-schooler, there is a path for you."
        iconName="Users"
      />

      <div className="bg-white dark:bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="space-y-16">

          {/* Pathways and Benefits split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Left Column: Pathways */}
            <div className="space-y-6">
              <div>
                <h3 className="font-sans text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Choose Your Pathway
                </h3>
                <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
                  Select the Rotary program matching your career point and availability.
                </p>
              </div>

              <div className="space-y-4">
                {pathways.map((path) => (
                  <div
                    key={path.id}
                    className="bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-sans text-base font-extrabold text-slate-950 dark:text-white">
                        {path.title}
                      </h4>
                      <span className={`text-[10px] font-bold font-mono tracking-wider uppercase px-2.5 py-1 rounded-full ${path.color}`}>
                        {path.target}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {path.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Core Member Benefits Grid below */}
              <div className="pt-6 border-t border-slate-200 dark:border-slate-850">
                <h3 className="font-sans text-lg font-extrabold text-slate-950 dark:text-white mb-4">
                  Core Membership Benefits
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {benefits.map((b, i) => {
                    const IconComponent = b.icon;
                    return (
                      <div key={i} className="flex gap-3">
                        <div className="p-2 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 rounded-xl h-fit">
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-slate-200">{b.title}</h4>
                          <p className="text-[11px] text-slate-400 leading-normal mt-0.5">{b.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Events & Calendar */}
            <div className="space-y-6">
              <div>
                <h3 className="font-sans text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  Upcoming Events Calendar
                </h3>
                <p className="text-sm text-slate-500 mt-1 dark:text-slate-400">
                  Participate as a guest volunteer. Registration is simple and transparent.
                </p>
              </div>

              <div className="space-y-4">
                {UPCOMING_EVENTS.map((event) => (
                  <div
                    key={event.id}
                    id={`event-${event.id}`}
                    className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold font-mono text-amber-600 dark:text-amber-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 shrink-0" />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 shrink-0" />
                          {event.time}
                        </span>
                      </div>
                      
                      <h4 className="font-sans text-sm sm:text-base font-extrabold text-slate-950 dark:text-white leading-snug">
                        {event.title}
                      </h4>
                      
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {event.description}
                      </p>
                      
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{event.location}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200/50 dark:border-slate-800/50 flex justify-between items-center">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">● Open to Guests</span>
                      <button
                        onClick={() => handleRSVP(event.title)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 dark:text-blue-400 hover:gap-1.5 transition-all cursor-pointer min-h-[36px] min-w-[64px]"
                      >
                        RSVP / Join event <ArrowRight className="h-3.5 w-3.5 animate-pulse" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Volunteer Callout */}
              <div className="bg-gradient-to-r from-emerald-900/10 via-teal-900/5 to-transparent p-5 rounded-3xl border border-emerald-100 dark:border-emerald-950/60 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-400">Not ready to take full membership?</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Register as a dynamic volunteer for upcoming projects.</p>
                </div>
                <button
                  onClick={handleVolunteerInquiry}
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-sm transition h-10"
                >
                  Volunteer
                </button>
              </div>

            </div>

          </div>

          </RevealSection>
        </div>
      </div>
    </div>
  );
}
