import React, { useState, useEffect } from 'react';
import { CLUB_INFO } from '../data';
import { CheckCircle, ArrowRight, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  date: string;
}

export default function ContactSection() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const [formErr, setFormErr] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr('');

    if (!name.trim()) return setFormErr('Your name is required.');
    if (!email.trim() || !email.includes('@')) return setFormErr('Please input a valid email address.');
    if (!subject.trim()) return setFormErr('Please input a subject heading.');
    if (!body.trim()) return setFormErr('Message body cannot be empty.');

    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, body })
      });

      if (!res.ok) throw new Error('Failed to send message');

      // Request was successful

      setName('');
      setEmail('');
      setSubject('');
      setBody('');
      setFormSuccess(true);
    } catch (err) {
      console.error(err);
      setFormErr('An error occurred while sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="contact-resources-page" className="animate-fade-in text-slate-850 dark:text-slate-100">

      <PageHero
        title="Contact Us"
        badge="Get In Touch"
        description="Have a project proposal, an inquiry, or wish to join our next meeting? We're here to listen."
        iconName="Mail"
        bgImage='assets/contact.png'
      />

      <div className="bg-slate-50 dark:bg-slate-950 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <RevealSection>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

              {/* Contact Information */}
              <div className="space-y-12">
                <div>
                  <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                    Our Secretariat
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300">
                    Reach out to us directly through phone, email, or drop by our weekly meetings.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-3 rounded-2xl shrink-0">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Meeting Address</h4>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {CLUB_INFO.meetingLocation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-3 rounded-2xl shrink-0">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Phone</h4>
                      <p className="text-slate-600 dark:text-slate-300">
                        {CLUB_INFO.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-3 rounded-2xl shrink-0">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Email</h4>
                      <a href={`mailto:${CLUB_INFO.email}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                        {CLUB_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-3 rounded-2xl shrink-0">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">Meetings</h4>
                      <p className="text-slate-600 dark:text-slate-300">
                        {CLUB_INFO.meetingTime}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Container */}
              <div className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/20 dark:shadow-none relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-indigo-600" />

                {formSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12 space-y-4"
                  >
                    <CheckCircle className="h-16 w-16 text-green-500 mb-2" />
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Message Sent</h3>
                    <p className="text-slate-600 dark:text-slate-300">We've received your inquiry and will be in touch shortly.</p>
                    <button
                      onClick={() => setFormSuccess(false)}
                      className="mt-6 px-6 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-full font-medium transition-colors"
                    >
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Send a Message</h3>
                    </div>

                    {formErr && (
                      <div className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl text-sm font-medium">
                        {formErr}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Your Name</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Subject</label>
                      <input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="How can we help?"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Message</label>
                      <textarea
                        rows={4}
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                        placeholder="Your inquiry details..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl px-6 py-4 font-bold transition-colors flex items-center justify-center gap-2 group"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                      {!isSubmitting && <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </RevealSection>
        </div>
      </div>
    </div>
  );
}
