/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import InteractionSection from './components/InteractionSection';
import ServiceSection from './components/ServiceSection';
import MembershipRegistrationSection from './components/MembershipRegistrationSection';
import EventRegistrationSection from './components/EventRegistrationSection';
import DonationSection from './components/DonationSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import MembersSection from './components/MembersSection';
import BoardOfMembersSection from './components/BoardOfMembersSection';
import FloatingActions from './components/FloatingActions';
import CustomCursor from './components/CustomCursor';

const METADATA_MAP: Record<string, { title: string; description: string }> = {
  home: {
    title: 'Rotary Kengeri Upanagara | Bangalore Chapter | Service Above Self',
    description: 'Welcome to the Rotary Kengeri Upanagara, a dedicated local chapter of Rotary International in Bangalore. Explore our service projects, dynamic leadership, and community impact.'
  },
  about: {
    title: 'About Us | Rotary Club of RKU',
    description: "Discover our history, mission, leaders, and our alignment with Rotary International's noble ideals of community welfare and Service Above Self."
  },
  projects: {
    title: 'Our Projects | Rotary Club of RKU',
    description: 'Explore our past and active humanitarian projects in Rajkot. From smart classrooms to clean water dams, see how we design sustainable community solutions.'
  },
  service: {
    title: 'Avenues of Service | Rotary Club of RKU',
    description: 'Learn about our core focus areas including education, hygiene, maternal care, environmental conservation, and local economic development.'
  },
  interaction: {
    title: 'Get Involved | Rotary Club of RKU',
    description: 'Discover the Rotary Youth Services, Interact, Rotaract, and other avenues to participate in service. Join a network of civic-minded change-makers.'
  },
  registration: {
    title: 'Join or Volunteer | Rotary Club of RKU',
    description: 'Register for upcoming events, sign up as a volunteer, or apply for full Rotary membership. Bridge your professional skills with civic action.'
  },
  donations: {
    title: 'Support Our Mission | Rotary Club of RKU',
    description: 'Donations made to Rotary RKU support vetted local projects and are eligible for 80G tax exemptions under the Income Tax Act. Every contribution transforms lives.'
  },
  gallery: {
    title: 'Media & Gallery | Rotary Club of RKU',
    description: 'Browse photos and media moments capturing our impactful community welfare drives, medical camps, and tree plantation campaigns in Rajkot.'
  },
  contact: {
    title: 'Contact Us | Rotary Kengeri Upanagara',
    description: 'Get in touch with the Rotary Kengeri Upanagara Secretariat. Find our office address, phone numbers, meeting locations, and useful resource catalogs.'
  },
  members: {
    title: 'Members | Rotary Kengeri Upanagara',
    description: 'Meet the dedicated members of Rotary Kengeri Upanagara.'
  },
  'board-of-members': {
    title: 'Board of Members | Rotary Kengeri Upanagara',
    description: 'Meet the leadership and board members of Rotary Kengeri Upanagara.'
  }
};

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('rku_rotary_dark_mode');
    if (saved !== null) {
      return saved === 'true';
    }
    return window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)').matches : false;
  });

  // Intent redirection state trackers
  const [preselectedInterest, setPreselectedInterest] = useState<'membership' | 'volunteer' | 'event' | undefined>(undefined);
  const [preselectedEventName, setPreselectedEventName] = useState<string | undefined>(undefined);

  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Sync dark mode class with root HTML document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('rku_rotary_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('rku_rotary_dark_mode', 'false');
    }
  }, [darkMode]);

  const handlePreselection = (interest: 'membership' | 'volunteer' | 'event', eventName?: string) => {
    setPreselectedInterest(interest);
    setPreselectedEventName(eventName);
  };

  const clearPreselectedField = () => {
    setPreselectedInterest(undefined);
    setPreselectedEventName(undefined);
  };

  const MainContent = () => {
    const location = useLocation();
    const currentTab = location.pathname.substring(1) || 'home';
    const metadata = METADATA_MAP[currentTab] || METADATA_MAP.home;
    
    // Scroll to top on route change
    useEffect(() => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }, [location.pathname]);

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "NGO",
      "name": "Rotary Kengeri Upanagara",
      "url": "https://rotaryrku.org/",
      "logo": "https://rotaryrku.org/assets/rotary-logo-color-2019-simplified%20(1).svg",
      "description": "A dedicated local chapter of Rotary International in Bangalore, focusing on community welfare and Service Above Self.",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Bangalore",
        "addressRegion": "Karnataka",
        "addressCountry": "IN"
      }
    };

    return (
      <>
        <Helmet>
          <title>{metadata.title}</title>
          <meta name="description" content={metadata.description} />
          <meta name="keywords" content="Rotary Club Kengeri Upanagara, Rotary Kengeri, NGO in Kengeri Bangalore, Community service Kengeri Upanagara, Rotary District 3191, Volunteer opportunities Kengeri, Best NGO in Bangalore South, Join Rotary Bangalore" />
          <link rel="canonical" href={`https://rotaryrku.org/#/${currentTab === 'home' ? '' : currentTab}`} />
          {/* Open Graph / Facebook */}
          <meta property="og:type" content="website" />
          <meta property="og:title" content={metadata.title} />
          <meta property="og:description" content={metadata.description} />
          <meta property="og:url" content={`https://rotaryrku.org/#/${currentTab === 'home' ? '' : currentTab}`} />
          {/* Twitter */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={metadata.title} />
          <meta name="twitter:description" content={metadata.description} />
          {/* JSON-LD Structured Data */}
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        </Helmet>
        <div className="min-h-screen flex flex-col justify-between transition-colors duration-300 bg-white dark:bg-slate-950 font-sans antialiased text-slate-800 dark:text-slate-100">
          
          {/* Premium Header */}
          <Header
            currentTab={currentTab}
            setCurrentTab={() => {}} // Legacy prop, safe to ignore now
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

          {/* Main viewport canvas */}
          <main className="flex-grow overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <Routes location={location} key={location.pathname}>
                  <Route path="/" element={<HomeSection setCurrentTab={() => {}} />} />
                  <Route path="/about" element={<AboutSection />} />
                  <Route path="/projects" element={<ProjectsSection />} />
                  <Route path="/interaction" element={<InteractionSection setCurrentTab={() => {}} setPreselectedInterest={handlePreselection} />} />
                  <Route path="/service" element={<ServiceSection />} />
                  <Route path="/registration" element={<MembershipRegistrationSection />} />
                  <Route path="/membership-registration" element={<MembershipRegistrationSection />} />
                  <Route path="/event-registration" element={<EventRegistrationSection />} />
                  <Route path="/donations" element={<DonationSection />} />
                  <Route path="/gallery" element={<GallerySection />} />
                  <Route path="/contact" element={<ContactSection />} />
                  <Route path="/members" element={<MembersSection />} />
                  <Route path="/board-of-members" element={<BoardOfMembersSection />} />
                  <Route path="*" element={<HomeSection setCurrentTab={() => {}} />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Structured Footer */}
          <Footer setCurrentTab={() => {}} />

          {/* Fixed Floating Actions */}
          <FloatingActions />

        </div>
      </>
    );
  };

  return (
    <HelmetProvider>
      <BrowserRouter>
        <CustomCursor />
        <MainContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}
