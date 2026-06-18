import React, { useState } from 'react';
import { Sparkles, ShieldCheck, CreditCard, CheckCircle2, QrCode } from 'lucide-react';
import PageHero from './PageHero';
import RevealSection from './RevealSection';

export default function DonationSection() {
  const [donorName, setDonorName] = useState('');
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('5000');
  const [frequency, setFrequency] = useState<'one-time' | 'recurring'>('one-time');
  const [projectFund, setProjectFund] = useState('general');
  const [payMethod, setPayMethod] = useState('razorpay_upi');

  const [errorMsg, setErrorMsg] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [gatewayOpen, setGatewayOpen] = useState(false);
  const [gatewayStep, setGatewayStep] = useState<'details' | 'success'>('details');
  const [receiptCode, setReceiptCode] = useState('');

  const preSets = ['1000', '2500', '5000', '10000'];

  const handleStartPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!donorName.trim()) return setErrorMsg('Donor name is required.');
    if (!email.trim() || !email.includes('@')) return setErrorMsg('Please input a valid email.');
    const amtNum = parseFloat(amount);
    if (isNaN(amtNum) || amtNum <= 0) return setErrorMsg('Please input a valid donation amount.');

    // Launch mock secure gateway
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setGatewayOpen(true);
      setGatewayStep('details');
    }, 1200);
  };

  const handleMockFinalize = () => {
    setReceiptCode('REC-' + Math.floor(100000 + Math.random() * 900000));
    setGatewayStep('success');
  };

  const handleReset = () => {
    setGatewayOpen(false);
    setDonorName('');
    setEmail('');
    setAmount('5000');
    setProjectFund('general');
  };

  return (
    <div id="donations-panel" className="space-y-0 text-slate-850 dark:text-slate-100 animate-fade-in">
      
      {/* Full-width premium Page Hero */}
      <PageHero
        title="Support Vetted Local Causes"
        badge="Financial Support"
        description="Make a secure, tax-deductible contribution to the Rotary Foundation or our local Rajkot service projects."
        iconName="CreditCard"
      />

      <div className="bg-white dark:bg-slate-950 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <RevealSection className="space-y-12">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left: Interactive Form */}
            <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-3xl p-6 md:p-8 shadow-sm">
              
              <h3 className="font-sans text-xl font-extrabold text-slate-950 dark:text-white mb-4">
                Secure Donation Portal
              </h3>

              <form onSubmit={handleStartPayment} className="space-y-6">
                
                {errorMsg && (
                  <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-905 p-4 rounded-xl text-xs font-semibold text-rose-800 dark:text-rose-400">
                    {errorMsg}
                  </div>
                )}

                {/* Donor Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Donor Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Ramesh Patel"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                    <input
                      type="email"
                      placeholder="ramesh@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* Target Fund Select */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Target Cause / Project</label>
                  <select
                    value={projectFund}
                    onChange={(e) => setProjectFund(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white cursor-pointer"
                  >
                    <option value="general">General Chapter Operations Fund</option>
                    <option value="polio">EndPolio Campaign (Regional Immunization)</option>
                    <option value="gyan">Project Gyan Digital Smart Tablets</option>
                    <option value="water">Kasturba Dham Check-Dam Development</option>
                    <option value="vocational">Women Tailoring vocational centers</option>
                  </select>
                </div>

                {/* One-time or Recurring */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Frequency</label>
                  <div className="flex bg-slate-200/50 dark:bg-slate-950 p-1 rounded-xl w-fit">
                    <button
                      type="button"
                      onClick={() => setFrequency('one-time')}
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                        frequency === 'one-time' ? 'bg-blue-700 text-white shadow-sm' : 'text-slate-500'
                      }`}
                    >
                      One-time Gift
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('recurring')}
                      className={`px-4 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                        frequency === 'recurring' ? 'bg-blue-700 text-white shadow-sm' : 'text-slate-500'
                      }`}
                    >
                      Monthly Sustainer
                    </button>
                  </div>
                </div>

                {/* Preset Amounts and Custom field */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Donation Amount (INR / ₹)</label>
                  <div className="grid grid-cols-4 gap-2.5">
                    {preSets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAmount(preset)}
                        className={`py-3 rounded-2xl font-bold font-mono text-sm border text-center transition-all cursor-pointer ${
                          amount === preset
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-400 dark:text-emerald-400'
                            : 'bg-white border-slate-200 text-slate-600 dark:bg-slate-950 dark:border-slate-850 dark:text-slate-400'
                        }`}
                      >
                        ₹{parseInt(preset).toLocaleString('en-IN')}
                      </button>
                    ))}
                  </div>

                  {/* Custom Input */}
                  <div className="relative mt-2">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-extrabold text-slate-400">₹</span>
                    <input
                      type="number"
                      placeholder="Or enter customized amount..."
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl pl-8 pr-4 py-3 text-sm font-bold font-mono outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>

                {/* Payment Integration Channel */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPayMethod('razorpay_upi')}
                      className={`p-3.5 rounded-2xl border text-xs font-bold text-left flex items-center justify-between cursor-pointer transition-all ${
                        payMethod === 'razorpay_upi'
                          ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:border-blue-400 dark:text-blue-400'
                          : 'border-slate-200 bg-white dark:bg-slate-950 dark:border-slate-850 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Razorpay UPI / Netbank
                      <QrCode className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPayMethod('paypal_cards')}
                      className={`p-3.5 rounded-2xl border text-xs font-bold text-left flex items-center justify-between cursor-pointer transition-all ${
                        payMethod === 'paypal_cards'
                          ? 'border-blue-500 bg-blue-50 text-blue-800 dark:bg-blue-950/40 dark:border-blue-400 dark:text-blue-400'
                          : 'border-slate-200 bg-white dark:bg-slate-950 dark:border-slate-850 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      Cards / PayPal
                      <CreditCard className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-md transition duration-200 cursor-pointer text-sm flex items-center justify-center gap-2"
                >
                  {isProcessing ? 'Connecting Secure Gateway...' : 'Initiate Secure Contribution'}
                </button>

              </form>

            </div>

            {/* Right: Transparency Info */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-6 md:p-8 rounded-3xl border border-slate-800 shadow text-white space-y-6">
                
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-6 w-6 text-amber-500" />
                  <span className="font-mono text-xs font-bold text-amber-500 uppercase tracking-widest">Transparency Pledge</span>
                </div>

                <h3 className="font-sans text-xl font-bold tracking-tight">Your Donation in Action</h3>
                
                <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                  Every single rupee contributed to the Rotary RKU project funds is audited and strictly tracked. We operate in partnerships with certified structural engineers, municipal departments, and RKU faculties to completely omit structural leakages.
                </p>

                <div className="space-y-4 pt-4 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white">80G Certificate</h4>
                      <p className="text-slate-400">All registered contributions offer up to 50% Indian tax deduction.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <div>
                      <h4 className="font-semibold text-white">Direct Project Allocation</h4>
                      <p className="text-slate-400">General management costs are fully covered by internal member dues.</p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Tax Banner */}
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl p-5 text-center text-xs space-y-1.5">
                <p className="font-bold text-slate-800 dark:text-slate-200 font-mono">Tax Exemption Code Checklist</p>
                <p className="text-slate-400 leading-normal">
                  CIT(E)/RJT/80G/90/18-19 • Audits published quarterly.
                </p>
              </div>

            </div>

          </div>

          {/* RAZORPAY MOCK POPUP MODAL GATEWAY */}
          {gatewayOpen && (
            <div className="fixed inset-0 bg-slate-950/75 flex items-center justify-center z-50 p-4 backdrop-blur-sm animate-fade-in">
              <div className="bg-white dark:bg-slate-950 w-full max-w-md rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl animate-scale-up">
                
                {/* Gateway Brand Header */}
                <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-5 text-white flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider opacity-60">SECORE TRANSACT SECURE</span>
                    <h4 className="font-bold text-sm tracking-tight">{payMethod === 'razorpay_upi' ? 'Razorpay Secure Checkout' : 'PayPal Secure Checkout'}</h4>
                  </div>
                  <div className="font-bold text-xs bg-white/20 px-2.5 py-1 rounded-md">testMode</div>
                </div>

                {/* Gateway Portal Body */}
                {gatewayStep === 'details' ? (
                  <div className="p-6 space-y-5">
                    <div className="flex justify-between items-center pb-3 border-b border-dashed border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-bold text-slate-500">Pay To:</span>
                      <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">Rotary Club of RKU Trust</span>
                    </div>

                    <div className="flex justify-between items-center pb-3 border-b border-dashed border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-bold text-slate-500">Donation amount:</span>
                      <span className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">₹{parseFloat(amount).toLocaleString('en-IN')}.00</span>
                    </div>

                    <div className="space-y-1.5 font-mono text-[11px] text-slate-500 bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-3 rounded-lg">
                      <p>● Donor: {donorName}</p>
                      <p>● Email: {email}</p>
                      <p>● Project: <span className="uppercase">{projectFund}</span></p>
                      <p>● Channel: {payMethod === 'razorpay_upi' ? 'UPI Redirect Verification' : 'Card Validation'}</p>
                    </div>

                    <div className="text-center text-[10px] text-slate-400">
                      Click 'Proceed' below to finalize this simulation.
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => setGatewayOpen(false)}
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2.5 rounded-xl cursor-pointer text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleMockFinalize}
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl cursor-pointer text-xs"
                      >
                        Proceed with Payment
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Success Receipt State */
                  <div className="p-6 text-center space-y-5 animate-fade-in text-slate-800 dark:text-slate-100">
                    <div className="bg-emerald-100 dark:bg-emerald-950 text-emerald-600 p-3.5 rounded-full w-fit mx-auto">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>

                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm text-slate-900 dark:text-white-85">Tax Receipt Generated</h4>
                      <p className="text-xs text-slate-400">Simulation completed successfully!</p>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-800/80 text-left font-mono text-[11px] space-y-1.5">
                      <p className="text-center font-bold pb-1 text-[10px] text-slate-400 uppercase border-b border-dashed border-slate-200/60 dark:border-slate-800/80">RECEIPT NO: {receiptCode}</p>
                      <p><strong className="text-slate-400">Donor:</strong> {donorName}</p>
                      <p><strong className="text-slate-400">Amount Paid:</strong> ₹{parseFloat(amount).toLocaleString('en-IN')}</p>
                      <p><strong className="text-slate-400">Allocated To:</strong> <span className="uppercase">{projectFund}</span></p>
                      <p><strong className="text-slate-400">Date:</strong> {new Date().toLocaleDateString('en-IN')}</p>
                      <p className="text-[10px] text-emerald-500 font-bold">✓ 80G COMPLIANCE CLEARED</p>
                    </div>

                    <div className="text-[10px] text-slate-400 italic leading-relaxed">
                      ✉ A digitized invoice and tax exemption copy has been simulation-sent to: <strong>{email}</strong>
                    </div>

                    <button
                      onClick={handleReset}
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl cursor-pointer text-xs"
                    >
                      Return to Portal
                    </button>
                  </div>
                )}

              </div>
            </div>
          )}

          </RevealSection>
        </div>
      </div>
    </div>
  );
}
