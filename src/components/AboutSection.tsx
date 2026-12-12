import { CheckCircle2, Clock, FileText, Heart, ShieldCheck, Users } from 'lucide-react';
import { INPATIENT_DAILY_SCHEDULE, WHY_WE_ARE_DIFFERENT } from '../data/seedData';
import type { HospitalInfo, MediaFile, PageId } from '../types/hospital';

interface AboutSectionProps {
  info: HospitalInfo;
  mediaFiles: MediaFile[];
  onNavigate?: (page: PageId) => void;
}

export function AboutSection({ info, mediaFiles, onNavigate }: AboutSectionProps) {
  const pdfDocuments = mediaFiles.filter((file) =>
    file.file_type.toLowerCase().includes('pdf')
  );

  return (
    <div className="bg-white">
      {/* Page Header Banner */}
      <div className="bg-[#F0FDF4] border-b border-emerald-100 py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0F7B2E]">
            About BG Hospital &amp; Research Centre
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Western Nepal’s Pioneer Neuropsychiatric, Geriatric &amp; Rehabilitation Hospital
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
            {info.nepali_name} · Estd. {info.estd_year} · {info.address}
          </p>
        </div>
      </div>

      {/* Main Story, Mission, Vision & Facility Overview */}
      <section className="py-12 sm:py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Narrative Column */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                  A Compassionate &ldquo;Home Away from Home&rdquo; Since 2013
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  {info.about_text}
                </p>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Despite the global prevalence of mental health conditions, Western Nepal historically lacked dedicated inpatient psychiatric and rehabilitation care. BG Hospital &amp; Research Centre Pvt. Ltd. (BGHRC) was founded to bridge this gap—offering a stigma-free, family-like environment where patients receive medical stabilization, psychological counseling, addiction recovery, and elderly residential care.
                </p>

                {/* Mission & Vision */}
                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-slate-200">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0A5E22] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#0F7B2E]" aria-hidden="true" />
                      <span>Our Mission</span>
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {info.mission_text}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0A5E22] flex items-center gap-2">
                      <Heart className="w-4 h-4 text-[#0F7B2E]" aria-hidden="true" />
                      <span>Our Vision</span>
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {info.vision_text}
                    </p>
                  </div>
                </div>
              </div>

              {/* Visiting Hours & Designated Visitors Box */}
              <div className="bg-[#F0FDF4] border border-emerald-200 rounded-xl p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#0F7B2E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Visiting Hours &amp; Designated Visitor Guidelines
                    </h3>
                    <p className="text-sm text-slate-700 mt-1 tabular-nums">
                      {info.visiting_hours}
                    </p>
                    <p className="text-xs text-slate-600 mt-1 tabular-nums">
                      Consultant Rounds: {info.consultant_rounds}
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-emerald-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed flex items-start gap-2.5">
                  <Users className="w-4 h-4 text-[#0F7B2E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold text-[#0A5E22]">Designated Visitors: </strong>
                    Upon admission, patients may nominate two designated family members who receive official Visitor Cards and are welcome during protected mealtimes to assist older patients.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Facility Graphic & Official Brochures */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="rounded-xl overflow-hidden border border-emerald-200 bg-white flex-1 flex flex-col">
                <div className="relative h-64 sm:h-72 bg-emerald-950">
                  <img
                    src="/assets/slides/slide-entrance.svg"
                    alt="BG Hospital & Research Centre Facility at Matepani, Pokhara-12"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {info.beds_count} · {info.reg_info}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                      Why BG Hospital Is Different (&ldquo;{info.motto}&rdquo;)
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {WHY_WE_ARE_DIFFERENT.map((point) => (
                        <li
                          key={point}
                          className="text-xs sm:text-sm text-slate-600 flex items-start gap-2"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0F7B2E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {pdfDocuments.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <h4 className="text-xs font-bold text-slate-700 mb-2">
                        Hospital Reference Documents
                      </h4>
                      <ul className="divide-y divide-slate-100">
                        {pdfDocuments.map((doc) => (
                          <li
                            key={doc.id}
                            className="py-2 flex items-center justify-between gap-3"
                          >
                            <span className="text-xs font-medium text-slate-700 inline-flex items-center gap-2 truncate">
                              <FileText
                                className="w-3.5 h-3.5 shrink-0 text-[#0F7B2E]"
                                aria-hidden="true"
                              />
                              <span className="truncate">{doc.title}</span>
                            </span>
                            {onNavigate && (
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate(
                                    doc.category.includes('Charity') ? 'help' : 'services'
                                  )
                                }
                                className="text-xs font-semibold text-[#0F7B2E] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                View Section
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Standard Operating Protocols (OPD & Inpatient Admission SOPs) */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0F7B2E]">
            Standard Operating Protocols (SOPs)
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            How Patient Care Works at BG Hospital
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-bold text-[#0F7B2E]">01. OPD Consultation</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                Escorted Outpatient Care &amp; Follow-Up
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Every OPD patient is personally escorted by a Duty Nurse or Health Assistant. Vitals (BP, TPR, height, weight) are recorded in the History Sheet before consultation, and our reception team provides a 24-hour reminder call prior to scheduled follow-up dates.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-bold text-[#0F7B2E]">02. Ward &amp; ER Admission</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                Safe Stabilization First
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Patients admitted from OPD or Emergency are settled comfortably in the ward before diagnostic blood draws or imaging (X-Ray, USG, Video EEG) are performed, accompanied at all times by nursing or paramedic staff.
              </p>
            </div>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <p className="text-xs font-bold text-[#0F7B2E]">03. High Care Units (HCUs)</p>
              <h3 className="mt-1 font-display text-base font-bold text-slate-900">
                Acute Crisis &amp; Detoxification Management
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Unstable patients requiring continuous monitoring, detoxification, IV medications, or Modified ECT are initially managed in our dedicated HCUs until declared stable by consultants to transition to general wards or private rooms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Inpatient Program Schedule Table */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#0F7B2E]">
            Inpatient Program for Residents
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Structured Daily Therapeutic Routine (6:00 AM – 10:00 PM)
          </h2>
          <p className="mt-2 text-sm text-slate-600 max-w-2xl">
            Our residential rehabilitation schedule balances medical rounds, Patanjali Yoga, nutritious meals, and recreational therapies.
          </p>

          <div className="mt-6 overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F0FDF4] border-b border-emerald-200 text-xs font-bold text-[#0A5E22]">
                  <th className="py-3.5 px-4 whitespace-nowrap">Time</th>
                  <th className="py-3.5 px-4">Patient Activity</th>
                  <th className="py-3.5 px-4">Staff Activity &amp; Care</th>
                  <th className="py-3.5 px-4">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {INPATIENT_DAILY_SCHEDULE.map((row) => (
                  <tr key={row.time} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-semibold text-[#0F7B2E] whitespace-nowrap tabular-nums">
                      {row.time}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-900">
                      {row.patientActivity}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{row.staffActivity}</td>
                    <td className="py-3 px-4 text-slate-500">{row.remarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
