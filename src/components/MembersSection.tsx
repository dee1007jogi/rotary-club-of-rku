import React from 'react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';
import MemberCard from './MemberCard';
import { Mail, Phone, MapPin, Briefcase } from 'lucide-react';

// Dummy data for members since it's not defined in data.ts
const MEMBERS = [
  {
    id: 'm1',
    name: 'Rtn. Ananya Sharma',
    profession: 'Software Architect',
    joined: '2020',
    email: 'ananya@example.com',
    phone: '+91 98765 00001',
    address: 'Kengeri Satellite Town, Bangalore',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=800'
  },
  {
    id: 'm2',
    name: 'Rtn. Vikram Singh',
    profession: 'Entrepreneur',
    joined: '2019',
    email: 'vikram@example.com',
    phone: '+91 98765 00002',
    address: 'Rajarajeshwari Nagar, Bangalore',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600&h=800'
  },
  {
    id: 'm3',
    name: 'Rtn. Priya Desai',
    profession: 'Healthcare Consultant',
    joined: '2021',
    email: 'priya@example.com',
    phone: '+91 98765 00003',
    address: 'Nagarbhavi, Bangalore',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600&h=800'
  }
];

export default function MembersSection() {
  return (
    <div className="space-y-0">
      <PageHero
        title="Our Members"
        badge="Community"
        description="The driving force behind Rotary Kengeri Upanagara's community initiatives."
        bgImage='assets/Gemini_Generated_Image_gu1hmagu1hmagu1h (1).png'
      />

      <div className="bg-slate-50 dark:bg-slate-950 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Meet Our Dedicated Members
            </h2>
            <p className="mt-4 text-slate-500 dark:text-slate-400">
              Our members are professionals and community leaders who share a passion for making a positive impact.
            </p>
          </div>

          <div className="space-y-12">
            {MEMBERS.map((member, index) => (
              <RevealSection key={member.id} delay={index * 0.1}>
                <MemberCard member={member} />
              </RevealSection>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
