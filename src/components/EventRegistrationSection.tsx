import React, { useState } from 'react';
import { Registration } from '../types';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';
import { UPCOMING_EVENTS } from '../data';

export default function EventRegistrationSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profession, setProfession] = useState('');
  const [interest, setInterest] = useState<'membership' | 'volunteer' | 'event'>('event');
  const [eventName, setEventName] = useState('');
  const [comment, setComment] = useState('');

  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) return setFormError('Name is required.');
    if (!email.trim() || !email.includes('@')) return setFormError('A valid email address is required.');
    if (!phone.trim() || phone.length < 8) return setFormError('A valid phone or contact number is required.');
    if (!profession.trim()) return setFormError('Please specify your profession or course of study.');
    if (interest === 'event' && !eventName) return setFormError('Please select which upcoming event you wish to RSVP under.');

    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, profession, interest, eventName })
      });

      if (!res.ok) throw new Error('Failed to submit application');

      const data = await res.json();
      
      const newApp: Registration = {
        id: data.registration?.id || 'reg-' + Date.now(),
        name,
        email,
        phone,
        profession,
        interest,
        eventName: interest === 'event' ? eventName : undefined,
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit', month: 'short', year: 'numeric',
          hour: '2-digit', minute: '2-digit',
        }),
      };

      setName('');
      setEmail('');
      setPhone('');
      setProfession('');
      setComment('');
      setEventName('');
      setSuccessMsg(true);
    } catch (err) {
      console.error(err);
      setFormError('Failed to connect to the server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDismissSuccess = () => {
    setSuccessMsg(false);
  };

  return (
    <div id="registration-forms" className="space-y-0 text-slate-850 dark:text-slate-100 animate-fade-in">
      <PageHero
        title="Event Registration"
        badge="RSVP"
        description="RSVP as an honorary guest to our upcoming local events."
        iconName="Ticket"
        bgImage='assets/Gemini_Generated_Image_ (1) (1).png'
      />

      <div className="bg-slate-50 dark:bg-slate-900/40 py-16">
        <div className="max-w-3xl mx-auto px-4">
          <RevealSection className="space-y-12">

            {!successMsg ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 md:p-8 shadow-sm">
                <div className="mb-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
                  <h3 className="font-sans text-xl font-extrabold text-slate-950 dark:text-white">
                    Event RSVP Form
                  </h3>
                  <p className="text-xs text-slate-400">Fill out your details to secure your spot.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {formError && (
                    <div className="bg-rose-50 dark:bg-rose-950/40 p-4 rounded-xl border border-rose-100 dark:border-rose-900/60 flex items-start gap-2.5 text-rose-800 dark:text-rose-400 text-xs font-semibold">
                      <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1">
                      <label htmlFor="reg-name" className="text-xs font-bold text-slate-700 dark:text-slate-300">Name</label>
                      <input
                        id="reg-name"
                        type="text"
                        placeholder="e.g. Dr. Amit Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="reg-email" className="text-xs font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                      <input
                        id="reg-email"
                        type="email"
                        placeholder="amit.sharma@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="reg-phone" className="text-xs font-bold text-slate-700 dark:text-slate-300">Contact Number</label>
                      <input
                        id="reg-phone"
                        type="tel"
                        placeholder="+91 99000 12345"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="reg-profession" className="text-xs font-bold text-slate-700 dark:text-slate-300">Profession / Study Area</label>
                      <input
                        id="reg-profession"
                        type="text"
                        placeholder="e.g. Software Engineer / Student at RKU"
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Registration Type</label>
                    <div className="flex flex-wrap gap-3">
                      <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${interest === 'event' ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400'}`}>
                        <input type="radio" name="interest" value="event" checked={interest === 'event'} onChange={() => setInterest('event')} className="hidden" />
                        RSVP for Event
                      </label>
                      <label className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${interest === 'volunteer' ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400'}`}>
                        <input type="radio" name="interest" value="volunteer" checked={interest === 'volunteer'} onChange={() => setInterest('volunteer')} className="hidden" />
                        Join as Volunteer
                      </label>
                    </div>
                  </div>

                  {interest === 'event' && (
                    <div className="space-y-1 animate-fade-in">
                      <label htmlFor="reg-event" className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Upcoming Event</label>
                      <select
                        id="reg-event"
                        value={eventName}
                        onChange={(e) => setEventName(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white cursor-pointer"
                      >
                        <option value="">-- Choose Event --</option>
                        {UPCOMING_EVENTS.map((evt) => (
                          <option key={evt.id} value={evt.title}>{evt.title}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label htmlFor="reg-comments" className="text-xs font-bold text-slate-700 dark:text-slate-300">Why do you wish to join us? (Optional)</label>
                    <textarea
                      id="reg-comments"
                      rows={3}
                      placeholder="Share your goals or areas of interest..."
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl px-6 py-4 font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 mt-4 group"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-500/30 rounded-3xl p-8 text-center max-w-lg mx-auto space-y-6 animate-fade-in shadow-sm">
                <div className="bg-emerald-100 dark:bg-emerald-900/60 p-4 rounded-full w-fit mx-auto text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-xl md:text-2xl font-extrabold text-slate-950 dark:text-white">
                    Application Received!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    We will be in touch with you shortly.
                  </p>
                </div>
                <button
                  onClick={handleDismissSuccess}
                  className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl cursor-pointer shadow transition"
                >
                  Submit Another Application
                </button>
              </div>
            )}
          </RevealSection>
        </div>
      </div>
    </div>
  );
}
