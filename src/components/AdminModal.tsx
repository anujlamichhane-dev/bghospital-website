import { useEffect, useState } from 'react';
import {
  Check,
  Download,
  FileText,
  Image as ImageIcon,
  Plus,
  Stethoscope,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import {
  createDoctorRecord,
  createMediaRecord,
  createServiceRecord,
  createSliderRecord,
  generateSqlBackup,
  removeDoctorRecord,
  removeServiceRecord,
  removeSliderRecord,
  saveHospitalInfoRecord,
} from '../data/database';
import type {
  HospitalBundle,
  HospitalInfo,
} from '../types/hospital';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  bundle: HospitalBundle;
  dbMode: 'sqlite-server' | 'local-storage';
  onBundleChange: (updated: HospitalBundle) => void;
}

type AdminTab = 'slider' | 'doctors' | 'services' | 'info' | 'media';

const SERVICE_CATEGORIES = [
  'Mental Health & Rehab',
  'Specialty Clinics',
  'Diagnostics & Emergency',
];

const ICON_OPTIONS = [
  'Brain',
  'ShieldAlert',
  'HeartHandshake',
  'Activity',
  'Sparkles',
  'Baby',
  'HeartPulse',
  'ClipboardCheck',
  'Sun',
  'Stethoscope',
  'Ambulance',
  'Microscope',
  'HandHeart',
];

export function AdminModal({
  isOpen,
  onClose,
  bundle,
  dbMode,
  onBundleChange,
}: AdminModalProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('slider');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Slider form state
  const [slideUrl, setSlideUrl] = useState('/assets/slides/slide-entrance.svg');
  const [slideTitle, setSlideTitle] = useState('');
  const [slideCaption, setSlideCaption] = useState('');

  // Doctor form state
  const [docName, setDocName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('');
  const [docDepartment, setDocDepartment] = useState('Neuropsychiatry');
  const [docQualification, setDocQualification] = useState('');
  const [docTimings, setDocTimings] = useState('OPD (9:00 AM – 4:00 PM)');

  // Service form state
  const [svcTitle, setSvcTitle] = useState('');
  const [svcCategory, setSvcCategory] = useState('Specialty Clinics');
  const [svcIcon, setSvcIcon] = useState('Stethoscope');
  const [svcDesc, setSvcDesc] = useState('');

  // Hospital info form state
  const [infoForm, setInfoForm] = useState<HospitalInfo>(bundle.hospitalInfo);

  // Media file form state
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaPath, setMediaPath] = useState('');
  const [mediaType, setMediaType] = useState('application/pdf');
  const [mediaCategory, setMediaCategory] = useState('Hospital Document');
  const [mediaDesc, setMediaDesc] = useState('');

  useEffect(() => {
    setInfoForm(bundle.hospitalInfo);
  }, [bundle.hospitalInfo]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const notify = (msg: string) => {
    setErrorMessage(null);
    setStatusMessage(msg);
  };

  const fail = (err: unknown) => {
    setStatusMessage(null);
    setErrorMessage(err instanceof Error ? err.message : 'Operation failed');
  };

  const handleDownloadSqlBackup = () => {
    try {
      const sqlContent = generateSqlBackup(bundle);
      const blob = new Blob([sqlContent], { type: 'application/sql;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'bghospital_backup.sql';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      notify('Downloaded bghospital_backup.sql dump file.');
    } catch (err) {
      fail(err);
    }
  };

  const handleAddSlide = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const created = await createSliderRecord({
        image_url: slideUrl,
        title: slideTitle,
        caption: slideCaption,
      });
      onBundleChange({
        ...bundle,
        sliderImages: [...bundle.sliderImages, created],
      });
      setSlideTitle('');
      setSlideCaption('');
      notify('Hero slide saved to database.');
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteSlide = async (id: number) => {
    setBusy(true);
    try {
      await removeSliderRecord(id);
      onBundleChange({
        ...bundle,
        sliderImages: bundle.sliderImages.filter((s) => s.id !== id),
      });
      notify('Hero slide removed.');
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleAddDoctor = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const created = await createDoctorRecord({
        name: docName,
        specialty: docSpecialty,
        department: docDepartment,
        qualification: docQualification,
        opd_timings: docTimings,
      });
      onBundleChange({
        ...bundle,
        doctors: [...bundle.doctors, created],
      });
      setDocName('');
      setDocSpecialty('');
      setDocQualification('');
      notify('Doctor profile added to database.');
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteDoctor = async (id: number) => {
    setBusy(true);
    try {
      await removeDoctorRecord(id);
      onBundleChange({
        ...bundle,
        doctors: bundle.doctors.filter((d) => d.id !== id),
      });
      notify('Doctor profile removed.');
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleAddService = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const created = await createServiceRecord({
        title: svcTitle,
        category: svcCategory,
        icon_name: svcIcon,
        short_description: svcDesc,
      });
      onBundleChange({
        ...bundle,
        services: [...bundle.services, created],
      });
      setSvcTitle('');
      setSvcDesc('');
      notify('Medical service saved to database.');
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteService = async (id: number) => {
    setBusy(true);
    try {
      await removeServiceRecord(id);
      onBundleChange({
        ...bundle,
        services: bundle.services.filter((s) => s.id !== id),
      });
      notify('Service removed.');
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleSaveInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const updated = await saveHospitalInfoRecord(infoForm);
      onBundleChange({
        ...bundle,
        hospitalInfo: updated,
      });
      notify('Hospital information updated.');
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const handleAddMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const created = await createMediaRecord({
        title: mediaTitle,
        file_path: mediaPath,
        file_type: mediaType,
        category: mediaCategory,
        description: mediaDesc,
      });
      onBundleChange({
        ...bundle,
        mediaFiles: [...bundle.mediaFiles, created],
      });
      setMediaTitle('');
      setMediaPath('');
      setMediaDesc('');
      notify('Document reference added.');
    } catch (err) {
      fail(err);
    } finally {
      setBusy(false);
    }
  };

  const tabs: Array<{ id: AdminTab; label: string }> = [
    { id: 'slider', label: `Hero Slider (${bundle.sliderImages.length})` },
    { id: 'doctors', label: `Doctors (${bundle.doctors.length})` },
    { id: 'services', label: `Services (${bundle.services.length})` },
    { id: 'info', label: 'Hospital Info' },
    { id: 'media', label: `Docs & Inquiries (${bundle.inquiries.length})` },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-6"
    >
      <div className="bg-white border border-emerald-200 rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#F0FDF4] border-b border-emerald-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="admin-modal-title"
              className="font-display text-lg font-bold text-[#0A5E22]"
            >
              Manage Hospital Content
            </h2>
            <p className="text-xs text-slate-600">
              Storage Engine:{' '}
              {dbMode === 'sqlite-server'
                ? 'Connected to Local SQLite Server (localhost:3001)'
                : 'Browser SQL Store (with Local SQLite Server auto-sync)'}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadSqlBackup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0A5E22] bg-white hover:bg-emerald-50 border border-emerald-300 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#0F7B2E]" aria-hidden="true" />
              <span>Download .SQL Backup</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Manage Content modal"
              className="w-10 h-10 rounded-lg border border-emerald-200 bg-white text-slate-700 hover:text-[#0A5E22] hover:bg-emerald-50 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 sm:px-6 py-2.5 border-b border-slate-200 bg-white flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setStatusMessage(null);
                  setErrorMessage(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0F7B2E] text-white'
                    : 'text-slate-600 hover:bg-[#F0FDF4] hover:text-[#0A5E22]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Feedback Banner */}
        {(statusMessage || errorMessage) && (
          <div className="px-5 sm:px-6 pt-3">
            {statusMessage && (
              <div
                role="status"
                className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#0A5E22] bg-[#F0FDF4] border border-emerald-200 rounded-lg px-3.5 py-2.5"
              >
                <Check className="w-4 h-4 shrink-0 text-[#0F7B2E]" />
                <span>{statusMessage}</span>
              </div>
            )}
            {errorMessage && (
              <div
                role="alert"
                className="text-xs sm:text-sm font-medium text-[#DC2626] bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
              >
                {errorMessage}
              </div>
            )}
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {activeTab === 'slider' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddSlide}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
              >
                <h3 className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-[#0F7B2E]" />
                  <span>Add Hero Slider Image</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="slide-url"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Image Path or URL *
                    </label>
                    <input
                      id="slide-url"
                      type="text"
                      required
                      value={slideUrl}
                      onChange={(e) => setSlideUrl(e.target.value)}
                      placeholder="/assets/slides/slide-entrance.svg"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="slide-title"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Headline *
                    </label>
                    <input
                      id="slide-title"
                      type="text"
                      required
                      value={slideTitle}
                      onChange={(e) => setSlideTitle(e.target.value)}
                      placeholder="e.g., 24-Hour Video EEG & Epilepsy Care"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="slide-caption"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Caption / Subtitle
                  </label>
                  <input
                    id="slide-caption"
                    type="text"
                    value={slideCaption}
                    onChange={(e) => setSlideCaption(e.target.value)}
                    placeholder="Short welcome or service summary shown on the slide"
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-slate-500">Quick fill:</span>
                    <button
                      type="button"
                      onClick={() => setSlideUrl('/assets/slides/slide-entrance.svg')}
                      className="px-2.5 py-1 rounded border border-emerald-200 bg-white text-[#0A5E22] hover:bg-[#F0FDF4] cursor-pointer"
                    >
                      Entrance Graphic
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideUrl('/assets/slides/slide-neuro-rehab.svg')}
                      className="px-2.5 py-1 rounded border border-emerald-200 bg-white text-[#0A5E22] hover:bg-[#F0FDF4] cursor-pointer"
                    >
                      Neuro Rehab Banner
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Slide</span>
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  Active Carousel Slides
                </h3>
                <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                  {bundle.sliderImages.map((slide) => (
                    <li
                      key={slide.id}
                      className="p-3.5 bg-white flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={slide.image_url}
                          alt={slide.title}
                          referrerPolicy="no-referrer"
                          className="w-20 h-12 rounded-md object-cover border border-slate-200 shrink-0 bg-emerald-950"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {slide.title}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {slide.image_url}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteSlide(slide.id)}
                        disabled={busy}
                        aria-label={`Delete slide '${slide.title}'`}
                        className="p-2 text-slate-500 hover:text-[#DC2626] rounded-lg hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'doctors' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddDoctor}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
              >
                <h3 className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-[#0F7B2E]" />
                  <span>Add Doctor Profile</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="doc-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Doctor Name *
                    </label>
                    <input
                      id="doc-name"
                      type="text"
                      required
                      value={docName}
                      onChange={(e) => setDocName(e.target.value)}
                      placeholder="e.g., Dr. Padam Khadka"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="doc-specialty"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Specialty / Title *
                    </label>
                    <input
                      id="doc-specialty"
                      type="text"
                      required
                      value={docSpecialty}
                      onChange={(e) => setDocSpecialty(e.target.value)}
                      placeholder="e.g., Orthopedic Surgeon"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="doc-dept"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Department *
                    </label>
                    <input
                      id="doc-dept"
                      type="text"
                      required
                      value={docDepartment}
                      onChange={(e) => setDocDepartment(e.target.value)}
                      placeholder="e.g., Orthopedics"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="doc-qual"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Qualification *
                    </label>
                    <input
                      id="doc-qual"
                      type="text"
                      required
                      value={docQualification}
                      onChange={(e) => setDocQualification(e.target.value)}
                      placeholder="e.g., MS (Orthopedics) · Consultant"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="flex-1">
                    <label
                      htmlFor="doc-timings"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      OPD / Round Timings
                    </label>
                    <input
                      id="doc-timings"
                      type="text"
                      value={docTimings}
                      onChange={(e) => setDocTimings(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Doctor</span>
                  </button>
                </div>
              </form>

              <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {bundle.doctors.map((doc) => (
                  <li
                    key={doc.id}
                    className="p-3.5 bg-white flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        {doc.name} ·{' '}
                        <span className="text-[#0F7B2E]">{doc.specialty}</span>
                      </p>
                      <p className="text-xs text-slate-500">
                        {doc.department} · {doc.qualification}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteDoctor(doc.id)}
                      disabled={busy}
                      aria-label={`Delete doctor '${doc.name}'`}
                      className="p-2 text-slate-500 hover:text-[#DC2626] rounded-lg hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddService}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4"
              >
                <h3 className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-[#0F7B2E]" />
                  <span>Add Medical Service or Department</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label
                      htmlFor="svc-title"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Service Title *
                    </label>
                    <input
                      id="svc-title"
                      type="text"
                      required
                      value={svcTitle}
                      onChange={(e) => setSvcTitle(e.target.value)}
                      placeholder="e.g., Physiotherapy Unit"
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="svc-cat"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Category *
                    </label>
                    <select
                      id="svc-cat"
                      value={svcCategory}
                      onChange={(e) => setSvcCategory(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    >
                      {SERVICE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="svc-icon"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Icon
                    </label>
                    <select
                      id="svc-icon"
                      value={svcIcon}
                      onChange={(e) => setSvcIcon(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                    >
                      {ICON_OPTIONS.map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="svc-desc"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Short Description *
                  </label>
                  <textarea
                    id="svc-desc"
                    rows={2}
                    required
                    value={svcDesc}
                    onChange={(e) => setSvcDesc(e.target.value)}
                    placeholder="Concise description of care, equipment, or treatment offered..."
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Service</span>
                  </button>
                </div>
              </form>

              <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {bundle.services.map((svc) => (
                  <li
                    key={svc.id}
                    className="p-3.5 bg-white flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900">
                        {svc.title} ·{' '}
                        <span className="text-xs font-medium text-[#0F7B2E]">
                          {svc.category}
                        </span>
                      </p>
                      <p className="text-xs text-slate-500 line-clamp-1">
                        {svc.short_description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteService(svc.id)}
                      disabled={busy}
                      aria-label={`Delete service '${svc.title}'`}
                      className="p-2 text-slate-500 hover:text-[#DC2626] rounded-lg hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'info' && (
            <form onSubmit={handleSaveInfo} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="info-emergency"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    24/7 Emergency Phone
                  </label>
                  <input
                    id="info-emergency"
                    type="text"
                    value={infoForm.emergency_phone}
                    onChange={(e) =>
                      setInfoForm((prev) => ({
                        ...prev,
                        emergency_phone: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label
                    htmlFor="info-reception"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Reception Phone
                  </label>
                  <input
                    id="info-reception"
                    type="text"
                    value={infoForm.reception_phone}
                    onChange={(e) =>
                      setInfoForm((prev) => ({
                        ...prev,
                        reception_phone: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label
                    htmlFor="info-ambulance"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Ambulance Phone
                  </label>
                  <input
                    id="info-ambulance"
                    type="text"
                    value={infoForm.ambulance_phone}
                    onChange={(e) =>
                      setInfoForm((prev) => ({
                        ...prev,
                        ambulance_phone: e.target.value,
                      }))
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label
                    htmlFor="info-email"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Hospital Email
                  </label>
                  <input
                    id="info-email"
                    type="email"
                    value={infoForm.email}
                    onChange={(e) =>
                      setInfoForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="info-address"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Hospital Address
                </label>
                <input
                  id="info-address"
                  type="text"
                  value={infoForm.address}
                  onChange={(e) =>
                    setInfoForm((prev) => ({ ...prev, address: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label
                  htmlFor="info-visiting"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Visiting Hours
                </label>
                <input
                  id="info-visiting"
                  type="text"
                  value={infoForm.visiting_hours}
                  onChange={(e) =>
                    setInfoForm((prev) => ({
                      ...prev,
                      visiting_hours: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label
                  htmlFor="info-about"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  About Us Overview
                </label>
                <textarea
                  id="info-about"
                  rows={4}
                  value={infoForm.about_text}
                  onChange={(e) =>
                    setInfoForm((prev) => ({ ...prev, about_text: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg cursor-pointer"
                >
                  Save Hospital Info
                </button>
              </div>
            </form>
          )}

          {activeTab === 'media' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddMedia}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
              >
                <h3 className="font-display text-sm font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#0F7B2E]" />
                  <span>Add Hospital Document / Media Reference</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={mediaTitle}
                    onChange={(e) => setMediaTitle(e.target.value)}
                    placeholder="Document Title"
                    aria-label="Document Title"
                    className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    required
                    value={mediaPath}
                    onChange={(e) => setMediaPath(e.target.value)}
                    placeholder="File Path or URL"
                    aria-label="File Path or URL"
                    className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={mediaType}
                    onChange={(e) => setMediaType(e.target.value)}
                    placeholder="MIME Type (application/pdf or image/svg+xml)"
                    aria-label="MIME Type"
                    className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                  <input
                    type="text"
                    value={mediaCategory}
                    onChange={(e) => setMediaCategory(e.target.value)}
                    placeholder="Category"
                    aria-label="Media Category"
                    className="px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={mediaDesc}
                    onChange={(e) => setMediaDesc(e.target.value)}
                    placeholder="Short description"
                    aria-label="Media Description"
                    className="flex-1 px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0F7B2E] hover:bg-[#0A5E22] rounded-lg cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Document</span>
                  </button>
                </div>
              </form>

              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 mb-2">
                  Stored Documents &amp; Assets ({bundle.mediaFiles.length})
                </h3>
                <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                  {bundle.mediaFiles.map((file) => (
                    <li
                      key={file.id}
                      className="p-3 bg-white flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {file.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {file.category} · {file.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 mb-2">
                  Recent Patient Inquiries &amp; Feedback ({bundle.inquiries.length})
                </h3>
                {bundle.inquiries.length === 0 ? (
                  <p className="text-xs text-slate-500 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4">
                    No patient inquiries submitted yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                    {bundle.inquiries.map((inq) => (
                      <li key={inq.id} className="p-3.5 bg-white space-y-1">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-slate-900">
                            {inq.name} · {inq.phone}
                          </span>
                          <span className="text-slate-500">{inq.subject}</span>
                        </div>
                        <p className="text-sm text-slate-700">{inq.message}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
