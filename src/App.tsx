import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, Clock, HandHeart, Phone, Stethoscope, Users } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { AdminModal } from './components/AdminModal';
import { ContactSection, PersistentFooter } from './components/ContactFooter';
import { DoctorsSection } from './components/DoctorsSection';
import { HeroCarousel } from './components/HeroCarousel';
import { HighlightsStrip } from './components/HighlightsStrip';
import { HowYouCanHelpSection } from './components/HowYouCanHelpSection';
import { ServiceIcon } from './components/ServiceIcon';
import { ServicesSection } from './components/ServicesSection';
import { TopBarAndNav } from './components/TopBarAndNav';
import { getInitialSeedBundle, loadHospitalDatabase } from './data/database';
import type { HospitalBundle, Inquiry, PageId } from './types/hospital';

export function App() {
  const [bundle, setBundle] = useState<HospitalBundle>(() => getInitialSeedBundle());
  const [dbMode, setDbMode] = useState<'sqlite-server' | 'local-storage'>('local-storage');
  const [activePage, setActivePage] = useState<PageId>('home');
  const [adminOpen, setAdminOpen] = useState(false);

  const syncData = useCallback(async () => {
    const result = await loadHospitalDatabase();
    setBundle(result.bundle);
    setDbMode(result.mode);
  }, []);

  useEffect(() => {
    syncData();
  }, [syncData]);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, []);

  const handleInquirySubmitted = (inquiry: Inquiry) => {
    setBundle((prev) => ({
      ...prev,
      inquiries: [inquiry, ...prev.inquiries],
    }));
  };

  const featuredServices = bundle.services.slice(0, 6);
  const featuredDoctors = bundle.doctors.slice(0, 6);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <TopBarAndNav
        info={bundle.hospitalInfo}
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <div>
            <HeroCarousel
              slides={bundle.sliderImages}
              info={bundle.hospitalInfo}
              onNavigate={handleNavigate}
            />

            <HighlightsStrip
              doctorsCount={bundle.doctors.length}
              onNavigate={handleNavigate}
            />

            {/* Welcome Intro & Multi-Page Navigation Overview */}
            <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-sm font-semibold text-[#0F7B2E]">
                      Welcome to BG Hospital &amp; Research Centre
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                      Western Nepal’s Pioneer Neuropsychiatric, Geriatric &amp; Multi-Specialty Care Center
                    </h2>
                    <p className="text-base text-slate-600 leading-relaxed">
                      {bundle.hospitalInfo.about_text}
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleNavigate('about')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg transition-colors min-h-[44px] cursor-pointer"
                      >
                        <span>Read About Us &amp; Daily Routine</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate('services')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0A5E22] bg-[#F0FDF4] hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                      >
                        <Stethoscope className="w-4 h-4" aria-hidden="true" />
                        <span>Explore All {bundle.services.length} Services</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate('doctors')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                      >
                        <Users className="w-4 h-4 text-[#0F7B2E]" aria-hidden="true" />
                        <span>Meet All {bundle.doctors.length} Doctors</span>
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-5 bg-[#F0FDF4] border border-emerald-200 rounded-xl p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <Clock
                        className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900">
                          Visiting Hours &amp; OPD Schedule
                        </h3>
                        <p className="mt-1 text-sm text-slate-700 tabular-nums">
                          {bundle.hospitalInfo.visiting_hours}
                        </p>
                        <p className="mt-1 text-xs text-slate-600 tabular-nums">
                          Consultant Rounds: {bundle.hospitalInfo.consultant_rounds}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-emerald-200/80 flex items-start gap-3">
                      <HandHeart
                        className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-sm font-bold text-slate-900">
                          Community Support &amp; Volunteer Program
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          Each year BG Hospital touches around 1,000 lives through clinical care, charity treatment, and our clinical volunteer program.
                        </p>
                        <button
                          type="button"
                          onClick={() => handleNavigate('help')}
                          className="mt-2.5 text-xs font-semibold text-[#0F7B2E] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Learn How You Can Help</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Departments Preview */}
            <section className="py-14 sm:py-16 bg-[#F8FAFC] border-b border-slate-200/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0F7B2E]">
                      Core Specialties &amp; Clinics
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      Featured Hospital Services
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigate('services')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F7B2E] hover:text-[#0A5E22] cursor-pointer"
                  >
                    <span>View All {bundle.services.length} Departments</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {featuredServices.map((service) => (
                    <article
                      key={service.id}
                      className="bg-white border border-slate-200 hover:border-emerald-300 rounded-xl p-5 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] border border-emerald-200 text-[#0F7B2E] flex items-center justify-center shrink-0">
                            <ServiceIcon name={service.icon_name} className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-medium text-slate-500">
                            {service.category}
                          </span>
                        </div>
                        <h3 className="mt-3.5 font-display text-base font-bold text-slate-900">
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                          {service.short_description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* Featured Doctors Preview */}
            <section className="py-14 sm:py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#0F7B2E]">
                      Specialist Consultants
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                      Senior Medical Team
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigate('doctors')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F7B2E] hover:text-[#0A5E22] cursor-pointer"
                  >
                    <span>Browse Full Doctors Directory ({bundle.doctors.length})</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {featuredDoctors.map((doc) => (
                    <article
                      key={doc.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {doc.name}
                        </h3>
                        <p className="text-sm font-semibold text-[#0F7B2E] mt-0.5">
                          {doc.specialty}
                        </p>
                        <p className="text-xs text-slate-600 mt-2">{doc.qualification}</p>
                      </div>
                      <p className="mt-3 pt-2.5 border-t border-slate-100 text-xs text-slate-500 tabular-nums">
                        {doc.opd_timings}
                      </p>
                    </article>
                  ))}
                </div>

                {/* Bottom Emergency & Contact Callout */}
                <div className="mt-10 bg-[#F0FDF4] border border-emerald-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-900">
                      Need Immediate Medical Assistance or Ambulance Dispatch?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 tabular-nums">
                      24/7 Emergency &amp; Ambulance: {bundle.hospitalInfo.emergency_phone} · Reception: {bundle.hospitalInfo.reception_phone}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={`tel:${bundle.hospitalInfo.emergency_phone.replace(/[^+\d]/g, '')}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors tabular-nums"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call 24/7 Emergency</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleNavigate('contact')}
                      className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0A5E22] bg-white hover:bg-emerald-50 border border-emerald-300 rounded-lg transition-colors cursor-pointer"
                    >
                      Contact &amp; Location Page
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activePage === 'about' && (
          <AboutSection
            info={bundle.hospitalInfo}
            mediaFiles={bundle.mediaFiles}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'services' && (
          <ServicesSection
            services={bundle.services}
            info={bundle.hospitalInfo}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'doctors' && (
          <DoctorsSection
            doctors={bundle.doctors}
            info={bundle.hospitalInfo}
          />
        )}

        {activePage === 'help' && (
          <HowYouCanHelpSection
            info={bundle.hospitalInfo}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'contact' && (
          <ContactSection
            info={bundle.hospitalInfo}
            onInquirySubmitted={handleInquirySubmitted}
          />
        )}
      </main>

      <PersistentFooter
        info={bundle.hospitalInfo}
        mediaFiles={bundle.mediaFiles}
        onNavigate={handleNavigate}
      />

      <AdminModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        bundle={bundle}
        dbMode={dbMode}
        onBundleChange={setBundle}
      />
    </div>
  );
}

export default App;
