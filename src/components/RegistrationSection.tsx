import React, { useState, useEffect } from 'react';
import { Registration } from '../types';
import { CheckCircle2, Ticket, ListFilter, ClipboardCheck, AlertCircle } from 'lucide-react';
import { UPCOMING_EVENTS } from '../data';
import PageHero from './PageHero';
import RevealSection from './RevealSection';

interface RegistrationSectionProps {
  preselectedInterest?: 'membership' | 'volunteer' | 'event';
  preselectedEventName?: string;
  clearPreselectedField?: () => void;
}

export default function RegistrationSection({
  preselectedInterest,
  preselectedEventName,
  clearPreselectedField,
}: RegistrationSectionProps) {
  // Local list of application registrations (persisted in localStorage or simple in-memory cache)
  const [apps, setApps] = useState<Registration[]>([]);
  const [activeSubTab, setActiveSubTab] = useState<'form' | 'list'>('form');

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('rku_rotary_registrations');
    if (saved) {
      try {
        setApps(JSON.parse(saved));
      } catch (e) {
        console.error("Failed loading local registrations", e);
      }
    }
  }, []);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [profession, setProfession] = useState('');
  const [interest, setInterest] = useState<'membership' | 'volunteer' | 'event'>('membership');
  const [eventName, setEventName] = useState('');
  const [comment, setComment] = useState('');

  // Apply pre-selections if any
  useEffect(() => {
    if (preselectedInterest) {
      setInterest(preselectedInterest);
    }
    if (preselectedEventName) {
      setEventName(preselectedEventName);
    }
  }, [preselectedInterest, preselectedEventName]);

  const [formError, setFormError] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);
  const [registeredItem, setRegisteredItem] = useState<Registration | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Validations
    if (!name.trim()) return setFormError('Name is required.');
    if (!email.trim() || !email.includes('@')) return setFormError('A valid email address is required.');
    if (!phone.trim() || phone.length < 8) return setFormError('A valid phone or contact number is required.');
    if (!profession.trim()) return setFormError('Please specify your profession or course of study.');
    if (interest === 'event' && !eventName) return setFormError('Please select which upcoming event you wish to RSVP under.');

    const newApp: Registration = {
      id: 'reg-' + Date.now(),
      name,
      email,
      phone,
      profession,
      interest,
      eventName: interest === 'event' ? eventName : undefined,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newApp, ...apps];
    setApps(updated);
    localStorage.setItem('rku_rotary_registrations', JSON.stringify(updated));

    // Clear form
    setName('');
    setEmail('');
    setPhone('');
    setProfession('');
    setComment('');
    if (clearPreselectedField) {
      clearPreselectedField();
    }

    setRegisteredItem(newApp);
    setSuccessMsg(true);
  };

  const handleDismissSuccess = () => {
    setSuccessMsg(false);
    setRegisteredItem(null);
    setActiveSubTab('list');
  };

  return (
    <div id="registration-forms" className="space-y-0 text-slate-850 dark:text-slate-100 animate-fade-in">
      
      {/* Full-width premium Page Hero */}
      <PageHero
        title="Membership & Event Registry"
        badge="Secure Portal"
        description="Enquire for full charter membership, join as a volunteer, or RSVP as an honorary guest to our upcoming local events."
        iconName="ClipboardCheck"
      />

      <div className="bg-slate-50 dark:bg-slate-900/40 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <RevealSection className="space-y-12">

      {/* Internal Navigation Subtabs */}
      <div className="flex bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-1 rounded-2xl w-fit mx-auto shadow-inner">
        <button
          onClick={() => { setActiveSubTab('form'); setSuccessMsg(false); }}
          className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold tracking-wide transition-all cursor-pointer ${
            activeSubTab === 'form'
              ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
          }`}
        >
          Registration Form
        </button>
        <button
          onClick={() => setActiveSubTab('list')}
          className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-bold tracking-wide transition-all flex items-center gap-1.5 cursor-pointer ${
            activeSubTab === 'list'
              ? 'bg-blue-700 text-white shadow-sm dark:bg-blue-600'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
          }`}
        >
          My Applications
          <span className="bg-amber-400 dark:bg-amber-500 text-slate-950 h-5 w-5 text-[10px] font-bold rounded-full flex items-center justify-center">
            {apps.length}
          </span>
        </button>
      </div>

      {/* Multi-mode Display container */}
      {activeSubTab === 'form' && !successMsg ? (
        
        /* Render Registration Form */
        <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-3xl p-6 md:p-8 shadow-sm max-w-2xl mx-auto">
          
          <div className="mb-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
            <h3 className="font-sans text-xl font-extrabold text-slate-950 dark:text-white">
              Application Intake Form
            </h3>
            <p className="text-xs text-slate-400">All fields are securely tracked in your offline cache.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Visual Error Callout */}
            {formError && (
              <div className="bg-rose-50 dark:bg-rose-950/40 p-4 rounded-xl border border-rose-100 dark:border-rose-900/60 flex items-start gap-2.5 text-rose-800 dark:text-rose-400 text-xs font-semibold">
                <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            {/* Grid fields layout */}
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

            {/* Interest categories Row */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Registration Type</span>
              <div className="grid grid-cols-3 gap-3">
                {(['membership', 'volunteer', 'event'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setInterest(type);
                      setFormError('');
                    }}
                    className={`p-3 rounded-2xl border text-xs font-bold text-center tracking-wide capitalize cursor-pointer transition-all ${
                      interest === type
                        ? 'bg-blue-50 border-blue-500 text-blue-700 dark:bg-blue-950/40 dark:border-blue-400 dark:text-blue-400'
                        : 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-950 dark:border-slate-850 dark:text-slate-400'
                    }`}
                  >
                    {type === 'event' ? 'RSVP Event' : type}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic event conditional dropdown */}
            {interest === 'event' && (
              <div className="space-y-1 animate-fade-in">
                <label htmlFor="reg-event-select" className="text-xs font-bold text-slate-700 dark:text-slate-300">Select Upcoming Event</label>
                <select
                  id="reg-event-select"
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
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg transition duration-200 cursor-pointer text-sm"
            >
              Submit Application
            </button>

          </form>

        </div>

      ) : activeSubTab === 'form' && successMsg ? (
        
        /* Render Application Success Screen */
        <div className="bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-500/30 rounded-3xl p-8 text-center max-w-lg mx-auto space-y-6 animate-fade-in shadow-sm">
          <div className="bg-emerald-100 dark:bg-emerald-900/60 p-4 rounded-full w-fit mx-auto text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-10 w-10" />
          </div>

          <div className="space-y-2">
            <h3 className="font-sans text-xl md:text-2xl font-extrabold text-slate-950 dark:text-white">
              Application Received!
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              The Rotary Club of RKU system has cataloged your application.
            </p>
          </div>

          {registeredItem && (
            <div className="bg-white dark:bg-slate-900 border border-emerald-200/50 dark:border-slate-800/80 p-5 rounded-2xl text-left text-xs space-y-2 max-w-sm mx-auto font-mono text-slate-600 dark:text-slate-300 shadow-sm">
              <p className="border-b border-dashed border-slate-100 dark:border-slate-800 pb-1 font-bold text-center text-slate-400 uppercase text-[10px]">
                Application Details
              </p>
              <p><strong className="text-slate-400">ID:</strong> {registeredItem.id}</p>
              <p><strong className="text-slate-400">Name:</strong> {registeredItem.name}</p>
              <p><strong className="text-slate-400">Email:</strong> {registeredItem.email}</p>
              <p><strong className="text-slate-400">Type:</strong> <span className="capitalize">{registeredItem.interest}</span></p>
              {registeredItem.eventName && <p><strong className="text-slate-400">Event:</strong> {registeredItem.eventName}</p>}
              <p><strong className="text-slate-400">Status:</strong> <span className="text-emerald-500 font-bold">● VETTED & LOGGED</span></p>
            </div>
          )}

          {/* Simulated Email Success */}
          <div className="text-[11px] text-slate-400 italic">
            ✉ A confirmation copy has been triggers and simulated to: <strong>{registeredItem?.email}</strong>
          </div>

          <button
            onClick={handleDismissSuccess}
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl cursor-pointer shadow transition"
          >
            Review Applications List
          </button>
        </div>

      ) : (
        
        /* Render Submitted Registrations list state */
        <div className="space-y-6 max-w-3xl mx-auto">
          {apps.length > 0 ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-1 text-slate-400 text-xs font-bold font-mono uppercase tracking-wider">
                  <ClipboardCheck className="h-4 w-4" />
                  <span>Submitted Records ({apps.length})</span>
                </div>
                <button
                  onClick={() => {
                    if (confirm("Are you sure you want to clear your local application cache?")) {
                      localStorage.removeItem('rku_rotary_registrations');
                      setApps([]);
                    }
                  }}
                  className="text-xs text-rose-500 font-semibold hover:underline cursor-pointer"
                >
                  Clear Cached History
                </button>
              </div>

              <div className="space-y-3">
                {apps.map((app) => (
                  <div
                    key={app.id}
                    id={`reg-${app.id}`}
                    className="bg-white dark:bg-slate-900 border border-slate-200/65 dark:border-slate-800/80 p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-sans text-sm md:text-base font-bold text-slate-950 dark:text-white-80">
                          {app.name}
                        </h4>
                        <span className="text-[10px] font-bold font-mono bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400 px-2 py-0.5 rounded-lg capitalize">
                          {app.interest === 'event' ? 'RSVP' : app.interest}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-medium">
                        {app.profession} • {app.email} • {app.phone}
                      </p>
                      {app.eventName && (
                        <div className="flex items-center gap-1 text-xs text-amber-600 dark:text-amber-400 font-semibold pt-1">
                          <Ticket className="h-3.5 w-3.5" />
                          <span>Event: {app.eventName}</span>
                        </div>
                      )}
                    </div>

                    <div className="sm:text-right flex flex-row sm:flex-col justify-between sm:justify-center items-center sm:items-end gap-2 border-t sm:border-t-0 border-slate-100 dark:border-slate-800/60 pt-2 sm:pt-0">
                      <span className="text-[10px] font-mono text-slate-400">{app.date}</span>
                      <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                        ● Logged
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-50 dark:bg-slate-900/40 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
              <ListFilter className="h-10 w-10 text-slate-400 mx-auto mb-3 animate-pulse" />
              <h4 className="text-sm font-semibold text-slate-600 dark:text-slate-400">No applications found in local cache.</h4>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">Fill out the intake form to register your application, which will instantly list here for testing.</p>
              <button
                onClick={() => setActiveSubTab('form')}
                className="bg-blue-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer mt-4 h-9"
              >
                Go to Form
              </button>
            </div>
          )}
        </div>
      )}

          </RevealSection>
        </div>
      </div>
    </div>
  );
}
