import React, { useState } from 'react';
import Hero from './Hero';
import ImpactStats from './ImpactStats';
import HomeAbout from './HomeAbout';
import RevealSection from './RevealSection';
import { CLUB_INFO } from '../data';
import { Newspaper, Quote, ArrowRight, ArrowLeft, Heart, Award, Sparkles } from 'lucide-react';

interface HomeSectionProps {
  setCurrentTab: (tab: string) => void;
}

export default function HomeSection({ setCurrentTab }: HomeSectionProps) {

  // Testimonials / Member Stories Database
  const memberStories = [
    {
      id: 'st-1',
      name: '– Rtn. Kiran Kumar K.N.',
      role: 'President | Rotary Kengeri Upanagara',
      story: 'Rotary Kengeri Upanagara has been more than just a club to me—it has been a platform for service, leadership, friendship, and personal growth. Through Rotary, I have had the opportunity to work alongside dedicated professionals and community leaders who share a common passion for making a positive impact in society. The fellowship, values, and service projects of our club have enriched my life and inspired me to serve beyond myself. I am proud to be a part of Rotary Kengeri Upanagara, where together we create lasting change in our community and build a better future for generations to come.',
      avatar: 'assets/kiran kumar N.jpeg',
    },
    {
      id: 'st-2',
      name: ' Rtn. Nagaraj V.',
      role: 'Member | Rotary Kengeri Upanagara',
      story: '"Being a member of Rotary Kengeri Upanagara has been a truly rewarding journey. Rotary has given me the opportunity to serve society, build meaningful friendships, and work alongside committed leaders who are passionate about creating positive change. The club\'s spirit of fellowship, teamwork, and community service inspires every member to contribute beyond their personal interests. I am proud to be associated with Rotary Kengeri Upanagara, a club that continues to make a lasting impact on the community through service and leadership."',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150',
    },
    {
      id: 'st-3',
      name: 'Rtn. Prashanth Agera',
      role: 'Member | Rotary Kengeri Upanagara',
      story: '"Rotary Kengeri Upanagara has provided me with a unique platform to serve the community, develop leadership skills, and build lifelong friendships. Being part of Rotary has enabled me to contribute to meaningful projects that create a positive impact on society while working alongside dedicated professionals and community leaders. The club\'s culture of service, fellowship, and personal growth makes it a truly enriching experience. I am proud to be a Rotarian and honored to be associated with Rotary Kengeri Upanagara."',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150',
    },
  ];

  const clubNews = [
    {
      id: 'news-1',
      title: 'Successful Joint Water Initiative with District 3060 Leaders',
      prio: 'Top Story',
      date: 'June 02, 2026',
      summary: 'Rotary RKU convened custom municipal meetings to deploy the next rainwater catchment check-dam at Kasturba Dham, combating Rajkot’s intense seasonal drought.',
      img: 'https://images.unsplash.com/photo-1468476775582-6bede20f356f?auto=format&fit=crop&q=80&w=400&h=250',
    },
    {
      id: 'news-2',
      title: 'RKU Rotaracts Launch Youth Literacy Tutoring Campaign',
      prio: 'District Feature',
      date: 'May 28, 2026',
      summary: 'Over 45 student mentors launched after-school weekend mathematics and coding lessons inside government digital rooms, benefiting 120 tribal schoolchildren.',
      img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=400&h=250',
    },
  ];

  const [activeStory, setActiveStory] = useState(0);

  const prevStory = () => {
    setActiveStory((activeStory - 1 + memberStories.length) % memberStories.length);
  };

  const nextStory = () => {
    setActiveStory((activeStory + 1) % memberStories.length);
  };

  return (
    <div id="home-view-wrapper" className="space-y-0 transition-colors duration-300">

      {/* 1. Hero */}
      <Hero setCurrentTab={setCurrentTab} />

      {/* 2. Impact statistics */}
      <ImpactStats />

      {/* 2.5 About Section snippet */}
      <HomeAbout setCurrentTab={setCurrentTab} />

      {/* 3. News & Features Grid Section */}
      <div className="bg-slate-50 dark:bg-slate-900/45 py-16 border-t border-b border-slate-200/40 dark:border-slate-800/20">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="space-y-12">

            <div className="text-center max-w-2xl mx-auto">
              <span className="font-mono text-xs font-semibold tracking-wider text-blue-700 dark:text-blue-400 uppercase bg-blue-50 dark:bg-blue-950/40 px-3 py-1 rounded-full">
                Announcements
              </span>
              <h2 className="font-sans text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white mt-3 tracking-tight">
                Latest News & Bulletins
              </h2>
              <p className="mt-3 text-slate-500 dark:text-slate-400 text-sm">
                Stay updated with recent localized service outcomes and direct partnerships.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {clubNews.map((news) => (
                <div
                  key={news.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row h-full"
                >
                  <div className="sm:w-1/3 h-48 sm:h-auto overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={news.img}
                      alt={news.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 sm:w-2/3 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px] font-mono font-bold">
                        <span className="text-purple-600 dark:text-purple-400 uppercase tracking-widest">{news.prio}</span>
                        <span className="text-slate-400">{news.date}</span>
                      </div>
                      <h3 className="font-sans text-base font-extrabold text-slate-950 dark:text-white leading-snug tracking-tight">
                        {news.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed block line-clamp-3">
                        {news.summary}
                      </p>
                    </div>

                    <button
                      onClick={() => { setCurrentTab('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline flex items-center gap-1.5 cursor-pointer max-w-fit mt-2"
                    >
                      Read project details <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </RevealSection>
        </div>
      </div>

      {/* 4. Interactive Testimonial Carousel */}
      <RevealSection delay={0.1} className="py-16 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-950 text-white overflow-hidden relative">
        <div className="absolute inset-0 z-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold font-mono tracking-widest text-amber-500 uppercase">
              <Quote className="h-4 w-4" />
              <span>Voices of Leadership</span>
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-white mt-2 tracking-tight">
              Testimonials & Member Stories
            </h2>
          </div>

          {/* Interactive Slides Container with strict tap targets of 44px */}
          <div className="min-h-[220px] max-w-3xl mx-auto text-center flex flex-col justify-between space-y-6 bg-white/5 border border-white/10 p-6 sm:p-8 rounded-3xl backdrop-blur-md">

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed italic font-medium max-w-2xl mx-auto">
              "{memberStories[activeStory].story}"
            </p>

            <div className="flex flex-col items-center gap-2 pt-2">
              <img
                src={memberStories[activeStory].avatar}
                alt={memberStories[activeStory].name}
                referrerPolicy="no-referrer"
                className="h-12 w-12 rounded-full object-cover border-2 border-amber-500 shadow-md"
              />
              <div>
                <h4 className="font-sans font-extrabold text-sm text-white">
                  {memberStories[activeStory].name}
                </h4>
                <p className="text-xs text-amber-400 font-mono tracking-wide">{memberStories[activeStory].role}</p>
              </div>
            </div>

            {/* Slider triggers */}
            <div className="flex items-center justify-center gap-4 pt-1">
              <button
                onClick={prevStory}
                aria-label="Previous Story"
                className="bg-white/10 hover:bg-white/20 p-2 rounded-xl border border-white/10 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors shadow"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <div className="flex gap-1.5">
                {memberStories.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStory(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer min-h-[12px] min-w-[12px] ${activeStory === idx ? 'w-6 bg-amber-400' : 'w-2.5 bg-white/20'
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={nextStory}
                aria-label="Next Story"
                className="bg-white/10 hover:bg-white/20 p-2 rounded-xl border border-white/15 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors shadow"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>

        </div>
      </RevealSection>

      {/* 5. Direct Causes Quicklinks bento list */}
      <div className="bg-white dark:bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection delay={0.2} className="space-y-10">

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 max-w-4xl mx-auto">
              <div>
                <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-wider block">Areas of Focus</span>
                <h2 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-1">
                  Serving our Seven Vital Causes
                </h2>
              </div>
              <button
                onClick={() => { setCurrentTab('service'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center gap-1 text-sm font-bold text-blue-700 dark:text-blue-400 hover:gap-1.5 transition-all cursor-pointer min-h-[44px]"
              >
                Explore Areas of Focus <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                { tag: 'Education', text: 'Digitizing remote learning spaces, tablet distributions.', icon: Award },
                { tag: 'Clean Water', text: 'Installing pure water towers, village check-dams.', icon: Sparkles },
                { tag: 'Health Care', text: 'Weekly vaccines sunday, cancer diagnostics camps.', icon: Heart },
                { tag: 'Local Economy', text: 'Providing high-speed tailoring kits and workshops.', icon: Newspaper }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-slate-50 dark:bg-slate-900/60 p-5 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm space-y-3"
                  >
                    <div className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 p-2.5 rounded-xl w-fit">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 font-mono">{item.tag}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">{item.text}</p>
                  </div>
                );
              })}
            </div>

          </RevealSection>
        </div>
      </div>

    </div>
  );
}
