import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CLUB_INFO, SOCIAL_LINKS } from '../data';
import { MapPin, Phone, Mail, Globe, ArrowUp, Calendar, Facebook, Instagram, Linkedin } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const navigate = useNavigate();
  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-slate-900 border-t border-slate-800 text-slate-300 transition-colors duration-300">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 py-8 px-4 text-center">
        <div className="mx-auto max-w-4xl">
          <h3 className="font-sans text-xl md:text-2xl font-bold text-white tracking-tight">
            Ready to make an impact with {CLUB_INFO.name}?
          </h3>
          <p className="text-blue-200 mt-2 text-sm md:text-base max-w-xl mx-auto">
            Become a part of the "People of Action" community in Bangalore. Volunteer, donate, or register for immediate membership.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => { navigate('/registration'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-6 py-2.5 rounded-xl transition duration-200 cursor-pointer text-sm"
            >
              Get Started
            </button>
            <button
              onClick={() => { navigate('/donations'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="bg-transparent hover:bg-white/10 text-white border border-white/20 font-semibold px-6 py-2.5 rounded-xl transition duration-200 cursor-pointer text-sm"
            >
              Support Our Projects
            </button>
          </div>
        </div>
      </div>

      {/* Main footer layout */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo, District & Mission */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="font-sans text-xl font-bold tracking-tight text-white">
                ROTARY <span className="text-amber-500">KENGERI UPANAGARA</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              We are a dedicated local chapter of Rotary International in Bangalore, India. Adhering to the guiding compass of <strong>Service Above Self</strong>, we work to empower communities, support education, and clean up the environment.
            </p>
            <div className="text-xs text-slate-500 font-mono">
              <p>Charter No: {CLUB_INFO.charterNo}</p>
              <p>Charter Date: {CLUB_INFO.charterDate}</p>
              <p>{CLUB_INFO.district} • Bangalore, India</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {['home', 'about', 'service', 'projects', 'gallery', 'contact'].map((tab) => (
                <li key={tab}>
                  <button
                    onClick={() => { navigate(`/${tab === 'home' ? '' : tab}`); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="hover:text-amber-400 transition-colors cursor-pointer text-left capitalize"
                  >
                    {tab === 'service' ? 'Our Causes' : tab === 'about' ? 'About Us' : tab}
                  </button>
                </li>
              ))}
              <li>
                <a href="https://www.rotary.org" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 text-slate-400 text-sm transition-colors block">
                  Rotary International ↗
                </a>
              </li>
              <li>
                <a href="https://brandcenter.rotary.org" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 text-slate-400 text-sm transition-colors block">
                  Rotary Brand Center ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Meeting Details</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <span>{CLUB_INFO.meetingLocation}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-amber-500 shrink-0" />
                <span>{CLUB_INFO.meetingTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-500 shrink-0" />
                <span>{CLUB_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-500 shrink-0" />
                <span>{CLUB_INFO.email}</span>
              </div>
            </div>
            
            <div className="mt-6 flex items-center gap-4">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Transparent Regulatory Banner */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">Transparency</h4>
            <p className="text-sm text-slate-400 mb-3">
              Donations made to Rotary RKU support vetted local projects and are eligible for tax exemptions under <strong>Section 80G</strong> of the Income Tax Act, India. 100% of public funds are funneled directly to service projects.
            </p>
            <div className="bg-slate-800/80 p-3 rounded-lg border border-slate-700/60 font-mono text-[11px] text-slate-400">
              <p>PAN No: AAAATR4670D</p>
              <p>80G Reg No: CIT(E)/RJT/80G/90/18-19</p>
              <p className="border-t border-slate-700/60 mt-1 pt-1 text-[10px] text-emerald-400">● AUDITED STATEMENTS ATTACHED</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 text-center md:flex md:justify-between md:items-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {CLUB_INFO.name}. All rights reserved. In affiliation with Rotary International and {CLUB_INFO.district}.
          </p>
          <button
            onClick={scrollUp}
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs text-amber-500 hover:text-amber-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-600 transition-all cursor-pointer"
          >
            Scroll to Top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
