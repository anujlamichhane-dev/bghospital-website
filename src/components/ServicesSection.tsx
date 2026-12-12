import { useState } from 'react';
import { Phone, Users } from 'lucide-react';
import type { HospitalInfo, HospitalService, PageId } from '../types/hospital';
import { filterServices, getServiceCategories } from '../utils/filters';
import { ServiceIcon } from './ServiceIcon';

interface ServicesSectionProps {
  services: HospitalService[];
  info?: HospitalInfo;
  onNavigate?: (page: PageId) => void;
}

export function ServicesSection({
  services,
  info,
  onNavigate,
}: ServicesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = getServiceCategories(services);
  const filtered = filterServices(services, selectedCategory);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Page Header Banner */}
      <div className="bg-[#F0FDF4] border-b border-emerald-100 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0F7B2E]">
            Medical Departments &amp; Special Services
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Comprehensive Mental Health, Geriatric &amp; Multi-Specialty Care
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            From 24/7 Emergency stabilization and High Care Units to 24-hour Video EEG, Memory Clinic (ARDS-Nepal), and holistic inpatient rehabilitation.
          </p>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
              Showing {filtered.length} of {services.length} hospital departments &amp; services
            </p>

            {/* Interactive Category Tabs */}
            <div
              role="tablist"
              aria-label="Filter services by department category"
              className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200 self-start"
            >
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                      active
                        ? 'bg-[#0F7B2E] text-white shadow-2xs'
                        : 'text-slate-600 hover:text-[#0A5E22] hover:bg-[#F0FDF4]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Services Grid */}
          {filtered.length === 0 ? (
            <div className="mt-8 bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-600">
              No services found in this category.
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((service) => (
                <article
                  key={service.id}
                  className="bg-white border border-slate-200 hover:border-emerald-300 rounded-xl p-6 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="w-11 h-11 rounded-lg bg-[#F0FDF4] border border-emerald-200 text-[#0F7B2E] flex items-center justify-center shrink-0">
                        <ServiceIcon name={service.icon_name} className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-slate-500">
                        {service.category}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-lg font-bold text-slate-900">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {service.short_description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Specialty & Emergency Callout Banner */}
          <div className="mt-12 bg-white border border-emerald-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                Need Consultation or 24/7 Emergency Support?
              </h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                Alongside Neuropsychiatry and Addiction Rehabilitation, BG Hospital provides General Medicine, Gynecology, Pediatrics, Orthopedics, ENT, Dermatology, Digital X-Ray, USG, Laboratory, ECG, Nebulization, and Oxygen services.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('doctors')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg transition-colors min-h-[44px] cursor-pointer"
                >
                  <Users className="w-4 h-4" aria-hidden="true" />
                  <span>View Specialist Doctors</span>
                </button>
              )}
              {info && (
                <a
                  href={`tel:${info.emergency_phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors min-h-[44px] tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Emergency: {info.emergency_phone}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
