// src/components/explore/PlotEnquiryForm.jsx
import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { submitPlotEnquiry } from '../../services/plotService';

export default function PlotEnquiryForm({ plot, onClose }) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [contactMethod, setContactMethod] = useState('Phone Call');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  if (!plot) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!consent) return;
    setSubmitting(true);

    const response = await submitPlotEnquiry({
      plotId: plot.id,
      plotNumber: plot.plotNumber,
      section: plot.section,
      fullName,
      phone,
      email,
      contactMethod,
      message,
      consent,
    });

    setSubmitting(false);
    setResult(response);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B211C]/70 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg rounded-[24px] border border-[#C9A24A]/50 bg-[#FDFBF6] p-6 text-[#0B211C] shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 rounded-full p-1.5 text-[#37443D] hover:bg-[#EFE6D2]"
        >
          <X className="h-5 w-5" />
        </button>

        {result ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto mb-3 h-12 w-12 text-[#2E8B22]" />
            <h3 className="font-serif text-2xl font-bold text-[#0B211C]">
              Enquiry Recorded (Development Preview)
            </h3>
            <p className="mt-2 text-sm text-[#37443D]">
              Your enquiry for <strong>Plot {plot.plotNumber}</strong> (
              {plot.section}) has been captured by the frontend mock service
              and is ready to be connected to your live backend API.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#0B211C] px-7 py-2.5 text-sm font-semibold text-white"
            >
              Back to Plot Explorer
            </button>
          </div>
        ) : (
          <>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8A6621]">
              DIRECT PLOT ENQUIRY
            </span>
            <h3 className="mt-1 font-serif text-2xl font-bold text-[#0B211C]">
              Enquire About Plot {plot.plotNumber}
            </h3>
            <p className="mt-1 text-xs text-[#37443D]">
              Plot ID: <span className="font-mono">{plot.id}</span> •{' '}
              {plot.section}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="mb-1 block font-semibold">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#C9A24A]/45 bg-white px-3.5 py-2.5 focus:border-[#0B211C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full rounded-xl border border-[#C9A24A]/45 bg-white px-3.5 py-2.5 focus:border-[#0B211C] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#C9A24A]/45 bg-white px-3.5 py-2.5 focus:border-[#0B211C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-semibold">
                  Preferred Contact Method (Optional)
                </label>
                <select
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value)}
                  className="w-full rounded-xl border border-[#C9A24A]/45 bg-white px-3.5 py-2.5 focus:border-[#0B211C] focus:outline-none"
                >
                  <option value="Phone Call">Phone Call</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Email">Email</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block font-semibold">
                  Message (Optional)
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share any questions regarding Plot dimensions, availability, or site visit timings..."
                  className="w-full rounded-xl border border-[#C9A24A]/45 bg-white px-3.5 py-2 focus:border-[#0B211C] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 pt-1 text-xs text-[#37443D]">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#0B211C]"
                />
                <span>
                  I authorize the Manodhya Residency team to contact me with
                  verified information regarding Plot {plot.plotNumber}.
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="mt-2 w-full rounded-full bg-gradient-to-r from-[#DFBE6F] via-[#C9A24A] to-[#B68933] py-3 text-sm font-bold text-[#0B211C] shadow-md transition-all hover:brightness-105 disabled:opacity-50"
              >
                {submitting ? 'Submitting Enquiry...' : 'Submit Plot Enquiry'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}