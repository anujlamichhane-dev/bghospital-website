import { Activity, Ambulance, Award, HeartHandshake } from 'lucide-react';
import type { PageId } from '../types/hospital';

interface HighlightsStripProps {
  doctorsCount: number;
  onNavigate?: (page: PageId) => void;
}

export function HighlightsStrip({ doctorsCount, onNavigate }: HighlightsStripProps) {
  const highlights: Array<{
    title: string;
    detail: string;
    icon: typeof Award;
    isEmergency: boolean;
    targetPage: PageId;
  }> = [
    {
      title: 'Qualified Doctors',
      detail: `${doctorsCount}+ Neuropsychiatrists, Physicians & Specialists`,
      icon: Award,
      isEmergency: false,
      targetPage: 'doctors',
    },
    {
      title: '24/7 Emergency',
      detail: 'Round-the-Clock Crisis Care, Ambulance & HCU',
      icon: Ambulance,
      isEmergency: true,
      targetPage: 'contact',
    },
    {
      title: 'Modern Technology',
      detail: '24h Video EEG, Digital X-Ray, USG & Pathology Lab',
      icon: Activity,
      isEmergency: false,
      targetPage: 'services',
    },
    {
      title: 'Best Nursing Care',
      detail: '15-Bed Inpatient Rehab & Compassionate Ward Care',
      icon: HeartHandshake,
      isEmergency: false,
      targetPage: 'about',
    },
  ];

  return (
    <section
      aria-label="Hospital Core Highlights"
      className="bg-[#F0FDF4] border-b border-emerald-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onNavigate?.(item.targetPage)}
                className="bg-white border border-emerald-200/80 hover:border-[#0F7B2E] rounded-xl p-4 flex items-start gap-3.5 text-left transition-colors shadow-2xs cursor-pointer"
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    item.isEmergency
                      ? 'bg-[#DC2626] text-white'
                      : 'bg-[#F0FDF4] text-[#0F7B2E] border border-emerald-200'
                  }`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
