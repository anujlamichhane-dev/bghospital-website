import { Calendar, Clock, HandHeart, HeartHandshake, Home, Mail, Phone } from 'lucide-react';
import type { HospitalInfo, PageId } from '../types/hospital';

interface HowYouCanHelpSectionProps {
  info: HospitalInfo;
  onNavigate: (page: PageId) => void;
}

export function HowYouCanHelpSection({
  info,
  onNavigate,
}: HowYouCanHelpSectionProps) {
  return (
    <div className="bg-white">
      {/* Page Header Banner */}
      <div className="bg-[#F0FDF4] border-b border-emerald-100 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0F7B2E]">
            Community Support, Charity Care &amp; Volunteering
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            How You Can Help BG Hospital Touch 1,000+ Lives Every Year
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Join our extended family of donors, advisors, and clinical volunteers supporting marginalized mental health patients across Western Nepal.
          </p>
        </div>
      </div>

      {/* Main Community Support & Donor Story (from How_you_can_Help.pdf) */}
      <section className="py-12 sm:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Supporting Wellbeing in Marginalized Communities
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Each year BG Hospital touches the lives of around 1,000 mentally ill people through its various roots—roots which only work with steady support from BG Hospital&rsquo;s friends, donors, and volunteers. Becoming part of the BG Hospital family, in whatever capacity, makes you a part of the journey and involves you in the rehabilitation and recovery of those who pass through our doors.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Many of BG Hospital&rsquo;s full-time staff started out as volunteers, many donors have become advisers, and many others have offered their enthusiasm, expertise, and encouragement over the years to make the organization as wide-reaching as it is today.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Our Social Sector Unit is in continuous need of fundraising to subsidize and pay for the treatments of patients who cannot afford their hospital stay. We value every contribution and ensure careful, structured, and transparent use of all resources offered.
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F0FDF4] border border-emerald-200 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-[#0F7B2E] text-white flex items-center justify-center shrink-0">
                  <HandHeart className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Social Sector &amp; Charity Treatment Fund
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    Sponsor inpatient medication, nutritious meals, or rehabilitation stays for indigent psychiatric and elderly patients.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-emerald-200/80 space-y-2 text-sm text-slate-700">
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="w-4 h-4 text-[#0F7B2E]" aria-hidden="true" />
                  <span>Hospital Desk: {info.emergency_phone} / {info.reception_phone}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#0F7B2E]" aria-hidden="true" />
                  <a
                    href={`mailto:${info.email}`}
                    className="text-[#0F7B2E] font-medium hover:underline"
                  >
                    {info.email}
                  </a>
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg transition-colors cursor-pointer"
              >
                Pledge Support or Contact Social Sector Unit
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Volunteer & Internship Program (from BG_Hospital.pdf) */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0F7B2E]">
            Clinical Volunteer &amp; Internship Program
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Be a Helping Hand at Western Nepal&rsquo;s First Psychiatric Hospital
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            In partnership with Move Nepal (IEC Nepal), BG Hospital welcomes domestic and international volunteers and interns aged 18+ to assist in patient-centered rehabilitation.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] border border-emerald-200 text-[#0F7B2E] flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Your Main Role &amp; Guidance
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Involve patients in therapeutic activities and counseling, assist with medication routines, and provide nursing aid under the direct guidance and training of hospital nurses.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] border border-emerald-200 text-[#0F7B2E] flex items-center justify-center">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Duration &amp; Weekly Schedule
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed tabular-nums">
                Minimum 1 month up to 1 year (flexible start any time). Volunteers serve Monday to Friday, 5 days per week, from 9:00 AM until 4:00 PM with holidays as per convenience.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] border border-emerald-200 text-[#0F7B2E] flex items-center justify-center">
                <Home className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-slate-900">
                Host Family Accommodation
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Hosted near Matepani in a local Nepalese family with 3 traditional meals daily (Dal Bhat for breakfast and dinner, and soup or Momos during lunch).
              </p>
            </div>
          </div>

          <div className="mt-6 bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-slate-600">
                <strong className="font-semibold text-slate-900">How to Apply (Ages 18+): </strong>
                Prepare your Curriculum Vitae (CV), Personal Motivation Letter, and introduction photos, and reach out via our Contact page or email{' '}
                <a
                  href={`mailto:${info.email}`}
                  className="text-[#0F7B2E] font-semibold hover:underline"
                >
                  {info.email}
                </a>
                .
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              Apply / Inquire Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
