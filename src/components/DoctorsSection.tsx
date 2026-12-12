import { useState } from 'react';
import { Clock, Search, UserRound } from 'lucide-react';
import type { Doctor, HospitalInfo } from '../types/hospital';
import { filterDoctors, getDoctorDepartments } from '../utils/filters';

interface DoctorsSectionProps {
  doctors: Doctor[];
  info?: HospitalInfo;
}

export function DoctorsSection({ doctors, info }: DoctorsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const departments = getDoctorDepartments(doctors);
  const filteredDoctors = filterDoctors(doctors, searchQuery, selectedDepartment);

  return (
    <div className="bg-white">
      {/* Page Header Banner */}
      <div className="bg-[#F0FDF4] border-b border-emerald-100 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0F7B2E]">Our Medical Team</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Qualified Specialists &amp; Consultant Doctors
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            Multidisciplinary Neuropsychiatrists, Physicians, Radiologists, Gynecologists, Pediatricians, Surgeons, and 24/7 Duty Medical Officers dedicated to patient recovery.
          </p>
        </div>
      </div>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Department Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4">
            <p className="text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
              Showing {filteredDoctors.length} of {doctors.length} doctors
              {info ? ` · Consultant Rounds: ${info.consultant_rounds}` : ''}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
              <div className="relative flex-1 sm:w-64">
                <label htmlFor="doctor-search" className="sr-only">
                  Search doctors by name or specialty
                </label>
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="doctor-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search doctor or specialty..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F7B2E] focus:border-[#0F7B2E] min-h-[44px]"
                />
              </div>

              <div>
                <label htmlFor="department-filter" className="sr-only">
                  Filter by department
                </label>
                <select
                  id="department-filter"
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full sm:w-56 px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F7B2E] focus:border-[#0F7B2E] min-h-[44px]"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept === 'All' ? 'All Departments' : dept}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Doctor Cards Grid */}
          {filteredDoctors.length === 0 ? (
            <div className="mt-8 bg-[#F0FDF4] border border-emerald-200 rounded-xl p-8 text-center">
              <p className="text-sm font-medium text-slate-700">
                No doctors match your search or selected department.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDepartment('All');
                }}
                className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg transition-colors cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDoctors.map((doctor) => (
                <article
                  key={doctor.id}
                  className="bg-white border border-slate-200 hover:border-emerald-300 rounded-xl p-5 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 rounded-full bg-[#F0FDF4] border border-emerald-200 text-[#0F7B2E] flex items-center justify-center shrink-0">
                        <UserRound className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-display text-base font-bold text-slate-900">
                          {doctor.name}
                        </h2>
                        <p className="text-sm font-semibold text-[#0F7B2E] mt-0.5">
                          {doctor.specialty}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                      <p>
                        <span className="font-semibold text-slate-700">Department:</span>{' '}
                        {doctor.department}
                      </p>
                      <p>{doctor.qualification}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-600 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#0F7B2E] shrink-0" aria-hidden="true" />
                    <span>{doctor.opd_timings}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
