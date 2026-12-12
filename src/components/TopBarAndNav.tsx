import { useState } from 'react';
import { Ambulance, Mail, MapPin, Menu, Phone, Settings2, X } from 'lucide-react';
import type { HospitalInfo, PageId } from '../types/hospital';

interface TopBarAndNavProps {
  info: HospitalInfo;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenAdmin: () => void;
}

export const NAV_PAGES: Array<{ id: PageId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'help', label: 'How You Can Help' },
  { id: 'contact', label: 'Contact' },
];

export function TopBarAndNav({
  info,
  activePage,
  onNavigate,
  onOpenAdmin,
}: TopBarAndNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Emergency & Contact Utility Strip */}
      <div className="bg-[#0A5E22] text-white text-xs border-b border-[#064E20]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${info.emergency_phone.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold px-2.5 py-1 rounded transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>24/7 Emergency: {info.emergency_phone}</span>
            </a>
            <a
              href={`tel:${info.ambulance_phone.replace(/[^+\d]/g, '')}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-emerald-50 hover:text-white transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Ambulance className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ambulance: {info.ambulance_phone}</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-emerald-100 whitespace-nowrap shrink-0 tabular-nums">
              Toll-Free (NTC): {info.toll_free_phone}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5 text-emerald-50">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-emerald-200" aria-hidden="true" />
              <span>{info.address}</span>
            </span>
            <a
              href={`mailto:${info.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-200" aria-hidden="true" />
              <span>{info.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-emerald-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 md:gap-8">
          {/* Zone 1: Brand Logo & Title */}
          <button
            type="button"
            onClick={() => handleSelectPage('home')}
            className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B2E] rounded-md"
          >
            <img
              src="/assets/logo.svg"
              alt="BG Hospital & Research Centre Logo"
              referrerPolicy="no-referrer"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-contain border border-emerald-200 bg-white shrink-0"
            />
            <span className="font-display text-base sm:text-xl font-bold tracking-tight text-[#0A5E22] whitespace-nowrap">
              BG Hospital
            </span>
          </button>

          {/* Zone 2: Multi-Page Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-700"
          >
            {NAV_PAGES.map((page) => {
              const isActive = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleSelectPage(page.id)}
                  className={`py-2 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F7B2E] rounded-xs ${
                    isActive
                      ? 'border-[#0F7B2E] text-[#0F7B2E] font-semibold'
                      : 'border-transparent text-slate-700 hover:border-[#0F7B2E] hover:text-[#0F7B2E]'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Manage Content"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F7B2E]"
            >
              <Settings2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Manage Content</span>
              <span className="sm:hidden">Manage</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-emerald-200 text-[#0A5E22] hover:bg-[#F0FDF4] transition-colors shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-t border-emerald-100 px-4 py-3 space-y-1"
          >
            {NAV_PAGES.map((page) => {
              const isActive = activePage === page.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => handleSelectPage(page.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center cursor-pointer ${
                    isActive
                      ? 'bg-[#F0FDF4] text-[#0F7B2E] font-semibold'
                      : 'text-slate-700 hover:bg-[#F0FDF4] hover:text-[#0F7B2E]'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
}
