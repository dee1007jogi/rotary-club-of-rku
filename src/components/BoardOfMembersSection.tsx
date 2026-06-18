import React, { useState } from 'react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';
import BoardMemberOrbitCard from './BoardMemberOrbitCard';

const BOARD_YEARS = ['2028-29', '2026-27', '2025-26'];

const BOARD_MEMBERS: Record<string, Array<{ id: string, name: string, designation: string, avenue: string, image: string }>> = {
  '2028-29': [
    {
      id: 'b1',
      name: 'Rtn. Sanjay Kumar',
      designation: 'President',
      avenue: 'Club Administration',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400'
    },
    {
      id: 'b2',
      name: 'Rtn. Deepa Reddy',
      designation: 'Secretary',
      avenue: 'Membership',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=400'
    }
  ],
  '2026-27': [
    {
      id: 'b3',
      name: 'Rtn. Anil Rao',
      designation: 'President',
      avenue: 'Club Administration',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400&h=400'
    },
    {
      id: 'b4',
      name: 'Rtn. Meera Joshi',
      designation: 'Director',
      avenue: 'Community Service',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400&h=400'
    }
  ],
  '2025-26': [
    {
      id: 'b5',
      name: 'Rtn. Kiran V',
      designation: 'President',
      avenue: 'Club Administration',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400'
    },
    {
      id: 'b6',
      name: 'Rtn. Suresh N',
      designation: 'Treasurer',
      avenue: 'Finance',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=400'
    },
    {
      id: 'b7',
      name: 'Rtn. Lakshmi P',
      designation: 'Director',
      avenue: 'Youth Service',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400'
    }
  ]
};

export default function BoardOfMembersSection() {
  const [activeYear, setActiveYear] = useState('2025-26');

  return (
    <div className="space-y-0">
      <PageHero
        title="Board of Members"
        badge="Leadership"
        description="Our leadership team steering the club's vision across various avenues of service."
        bgImage='assets/Gemini_Generated_Image_dnemyldnemyldnem (1).png'
      />

      <div className="bg-slate-50 dark:bg-slate-950 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          {/* Year Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {BOARD_YEARS.map(year => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer shadow-sm ${activeYear === year
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
              >
                {year}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BOARD_MEMBERS[activeYear]?.map((member, index) => (
              <RevealSection key={member.id} delay={index * 0.1}>
                <BoardMemberOrbitCard member={member as any} />
              </RevealSection>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
