import { useState } from 'react';
import {
  Ambulance,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
} from 'lucide-react';
import { createInquiryRecord } from '../data/database';
import type { HospitalInfo, Inquiry, MediaFile, PageId } from '../types/hospital';
import { NAV_PAGES } from './TopBarAndNav';

interface ContactSectionProps {
  info: HospitalInfo;
  onInquirySubmitted: (inquiry: Inquiry) => void;
}

export function ContactSection({
  info,
  onInquirySubmitted,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('OPD Appointment / Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitted(false);

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, phone number, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const created = await createInquiryRecord({
        name,
        phone,
        email,
        subject,
        message,
      });
      onInquirySubmitted(created);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not send message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F0FDF4]">
      {/* Page Header Banner */}
      <div className="bg-white border-b border-emerald-100 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0F7B2E]">
            Contact, Visiting Hours &amp; Location
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Reach BG Hospital Anytime (24/7 Emergency &amp; Reception)
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Our emergency desk, ambulance dispatch, and reception staff at Matepani, Pokhara-12 are ready to assist patients and families around the clock.
          </p>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Contact Details & Visiting Hours */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white border border-emerald-200 rounded-xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Hospital Address</h2>
                    <p className="text-sm text-slate-600 mt-0.5">{info.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      24/7 Emergency &amp; Reception
                    </h2>
                    <p className="text-sm text-slate-700 mt-0.5 tabular-nums">
                      Emergency:{' '}
                      <a
                        href={`tel:${info.emergency_phone.replace(/[^+\d]/g, '')}`}
                        className="font-semibold text-[#DC2626] hover:underline"
                      >
                        {info.emergency_phone}
                      </a>
                    </p>
                    <p className="text-sm text-slate-600 tabular-nums">
                      Reception: {info.reception_phone}
                    </p>
                    {info.toll_free_phone && (
                      <p className="text-sm text-slate-600 tabular-nums">
                        Toll-Free Helpline (NTC): {info.toll_free_phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Ambulance
                    className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Ambulance Dispatch</h2>
                    <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                      {info.ambulance_phone} (24 Hours)
                    </p>
                  </div>
                </div>

                {info.fax && (
                  <div className="flex items-start gap-3">
                    <Printer
                      className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-sm font-bold text-slate-900">Fax</h2>
                      <p className="text-sm text-slate-600 mt-0.5 tabular-nums">
                        {info.fax}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">Email &amp; Web</h2>
                    <p className="text-sm text-slate-600 mt-0.5">
                      <a
                        href={`mailto:${info.email}`}
                        className="text-[#0F7B2E] hover:underline font-medium"
                      >
                        {info.email}
                      </a>
                      {info.website ? ` · ${info.website}` : ''}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h2 className="text-sm font-bold text-slate-900">
                      General Visiting Hours
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 tabular-nums">
                      {info.visiting_hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Matepani Location Map Card */}
              <div className="bg-white border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-sm font-bold text-slate-900">
                    Location Map — Matepani, Pokhara-12
                  </h2>
                  <span className="text-xs font-medium text-[#0F7B2E]">
                    BG Chowk, Kaski
                  </span>
                </div>
                <div className="rounded-lg overflow-hidden border border-slate-200 bg-[#F8FAFC] h-48 flex flex-col items-center justify-center p-4 text-center relative">
                  <MapPin className="w-8 h-8 text-[#0F7B2E] mb-2" aria-hidden="true" />
                  <p className="font-display text-sm font-bold text-slate-900">
                    BG Hospital &amp; Research Centre Pvt. Ltd.
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Matepani, BG Chowk, Ward No. 12, Pokhara, Kaski, Western Nepal
                  </p>
                  <p className="text-xs text-slate-500 mt-2 tabular-nums">
                    Coordinates: 28.2186° N, 84.0064° E · Near Matepani Gumba Road
                  </p>
                </div>
              </div>
            </div>

            {/* Right Inquiry & Feedback Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-emerald-200 rounded-xl p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Please Tell Us What You Think / Send an Inquiry
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Request OPD timings, inquire about inpatient or elderly stay admission, or share patient feedback directly with our hospital administration.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F7B2E] focus:border-[#0F7B2E] min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+977-98..."
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F7B2E] focus:border-[#0F7B2E] min-h-[44px]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F7B2E] focus:border-[#0F7B2E] min-h-[44px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-subject"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Topic
                      </label>
                      <select
                        id="inq-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0F7B2E] focus:border-[#0F7B2E] min-h-[44px]"
                      >
                        <option value="OPD Appointment / Inquiry">
                          OPD Appointment / Inquiry
                        </option>
                        <option value="Inpatient / Elderly Care">
                          Inpatient / Elderly Care
                        </option>
                        <option value="Drug & Alcohol Rehab">
                          Drug &amp; Alcohol Rehab
                        </option>
                        <option value="Patient Feedback">Patient Feedback</option>
                        <option value="Volunteer / Charity Support">
                          Volunteer / Charity Support
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Message *
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our care team assist you?"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F7B2E] focus:border-[#0F7B2E]"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-sm font-medium text-[#DC2626]">
                      {errorMsg}
                    </p>
                  )}

                  {submitted && (
                    <div
                      role="status"
                      className="flex items-center gap-2 text-sm font-medium text-[#0A5E22] bg-[#F0FDF4] border border-emerald-200 rounded-lg px-4 py-3"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#0F7B2E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        Thank you. Your message has been recorded for our hospital reception team.
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] disabled:opacity-60 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface PersistentFooterProps {
  info: HospitalInfo;
  mediaFiles: MediaFile[];
  onNavigate: (page: PageId) => void;
}

export function PersistentFooter({
  info,
  mediaFiles,
  onNavigate,
}: PersistentFooterProps) {
  return (
    <footer className="bg-[#064E20] text-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-emerald-800">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.svg"
                alt="BG Hospital Logo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full bg-white object-contain p-0.5 shrink-0"
              />
              <div>
                <p className="font-display text-lg font-bold text-white">{info.name}</p>
                <p className="text-xs text-emerald-200">
                  Motto: &ldquo;{info.motto}&rdquo; · Estd. {info.estd_year}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-emerald-100/90 leading-relaxed max-w-md">
              {info.tagline}. {info.reg_info}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">
              Hospital Pages
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_PAGES.map((page) => (
                <li key={page.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page.id)}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    {page.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white">
              Emergency &amp; Contact
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-emerald-100 tabular-nums">
              <li>
                24/7 Emergency:{' '}
                <a
                  href={`tel:${info.emergency_phone.replace(/[^+\d]/g, '')}`}
                  className="text-white font-semibold hover:underline"
                >
                  {info.emergency_phone}
                </a>
              </li>
              <li>Reception: {info.reception_phone}</li>
              <li>Ambulance (24h): {info.ambulance_phone}</li>
              <li>Toll-Free (NTC): {info.toll_free_phone}</li>
              <li>
                Email:{' '}
                <a href={`mailto:${info.email}`} className="hover:underline text-white">
                  {info.email}
                </a>
              </li>
              <li className="text-xs text-emerald-200 pt-1">
                {mediaFiles.length} hospital documents &amp; brochures indexed
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-emerald-200">
          <p>&copy; {new Date().getFullYear()} {info.name} All rights reserved.</p>
          <p className="tabular-nums">
            24/7 Emergency: {info.emergency_phone} · {info.address}
          </p>
        </div>
      </div>
    </footer>
  );
}
