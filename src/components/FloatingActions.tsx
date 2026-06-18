import React, { useState, useEffect } from 'react';
import { ArrowUp, Phone, MessageCircle } from 'lucide-react';
import { CLUB_INFO } from '../data';

export default function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  // Show "back to top" button when scrolled down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Format phone number for links (strip spaces and add country code if needed)
  const phoneRaw = CLUB_INFO.phone.replace(/[^0-9]/g, '');
  const waLink = `https://wa.me/91${phoneRaw}`;
  const telLink = `tel:+91${phoneRaw}`;

  return (
    <>
      {/* Left Side Actions (WhatsApp & Call) */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">
        {/* WhatsApp Button */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 h-12 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 group relative"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="absolute left-full ml-3 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Chat on WhatsApp
          </span>
        </a>

        {/* Call Button */}
        <a
          href={telLink}
          className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 hover:scale-110 transition-all duration-300 group relative"
          aria-label="Call us"
        >
          <Phone className="h-5 w-5" />
          <span className="absolute left-full ml-3 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Call Us
          </span>
        </a>
      </div>

      {/* Right Side Action (Back to Top) */}
      <div
        className={`fixed bottom-6 right-6 z-50 transition-all duration-500 transform ${
          isVisible ? 'translate-y-0 opacity-100 visible' : 'translate-y-10 opacity-0 invisible'
        }`}
      >
        <button
          onClick={scrollToTop}
          className="flex items-center justify-center w-12 h-12 bg-slate-800 dark:bg-slate-700 text-white rounded-full shadow-lg hover:bg-slate-900 dark:hover:bg-slate-600 hover:scale-110 transition-all duration-300"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      </div>
    </>
  );
}
