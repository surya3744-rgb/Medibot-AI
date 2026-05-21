import { useState } from 'react';
import { hospitalItems } from '../data/appData';

function HospitalsPage({ onStartChat }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedHospital, setExpandedHospital] = useState(null);

  const filteredHospitals = hospitalItems.filter((hospital) => {
    const query = searchQuery.toLowerCase();
    return (
      hospital.title.toLowerCase().includes(query) ||
      hospital.detail.toLowerCase().includes(query) ||
      hospital.specialties?.some((s) => s.toLowerCase().includes(query)) ||
      hospital.address?.toLowerCase().includes(query)
    );
  });

  const toggleExpand = (title) => {
    setExpandedHospital((prev) => (prev === title ? null : title));
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="relative overflow-hidden rounded-[2.1rem] border border-white/70 bg-white/78 p-6 shadow-[0_30px_90px_-44px_rgba(15,23,42,0.48)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76 sm:p-8">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-72 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.18),transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.12),transparent_55%)]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 dark:border-sky-500/10 dark:bg-sky-500/10 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_5px_rgba(16,185,129,0.16)]" />
              Nearby care facilities
            </div>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Find a Hospital
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
              Discover nearby hospitals, clinics, and emergency care centers. Search by name, specialty, or location. Call directly or get directions on the map.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartChat}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_24px_44px_-24px_rgba(14,165,233,0.72)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_28px_52px_-24px_rgba(14,165,233,0.82)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
          >
            Ask MediBot
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      <div className="rounded-[1.5rem] border border-slate-200/80 bg-white/85 px-4 py-3 shadow-sm dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by hospital name, specialty, or location..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-medium text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="text-sm text-slate-500 dark:text-slate-400">
        Showing {filteredHospitals.length} of {hospitalItems.length} hospitals
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredHospitals.map((hospital) => (
          <article
            key={hospital.title}
            className="group rounded-[1.85rem] border border-white/70 bg-white/78 p-6 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-sky-200 hover:shadow-[0_34px_80px_-40px_rgba(14,165,233,0.25)] dark:border-white/10 dark:bg-slate-950/74 dark:hover:border-sky-500/20"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700 dark:border-sky-500/10 dark:bg-sky-500/10 dark:text-sky-300">
                {hospital.meta}
              </div>
              {hospital.open247 && (
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:border-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-300">
                  24/7
                </span>
              )}
            </div>

            <h2 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
              {hospital.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {hospital.detail}
            </p>

            {hospital.specialties && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {hospital.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 text-[10px] font-medium text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            )}

            {hospital.address && (
              <div className="mt-4 flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
                <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{hospital.address}</span>
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {hospital.phone && (
                <a
                  href={`tel:${hospital.phone}`}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700 transition hover:-translate-y-0.5 hover:bg-sky-100 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-300"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  {hospital.phone}
                </a>
              )}

              {hospital.mapsLink && (
                <a
                  href={hospital.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:-translate-y-0.5 hover:bg-emerald-100 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300"
                >
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                    <line x1="9" y1="3" x2="9" y2="18" />
                    <line x1="15" y1="6" x2="15" y2="21" />
                  </svg>
                  Get Directions
                </a>
              )}

              <button
                type="button"
                onClick={() => toggleExpand(hospital.title)}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="3" y1="9" x2="21" y2="9" />
                  <line x1="9" y1="21" x2="9" y2="9" />
                </svg>
                {expandedHospital === hospital.title ? 'Hide Map' : 'View Map'}
              </button>
            </div>

            {expandedHospital === hospital.title && hospital.mapUrl && (
              <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200/80 dark:border-white/10">
                <iframe
                  src={hospital.mapUrl}
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${hospital.title}`}
                />
              </div>
            )}
          </article>
        ))}
      </section>

      {filteredHospitals.length === 0 && (
        <div className="rounded-[1.5rem] border border-slate-200/80 bg-white/85 p-8 text-center dark:border-white/10 dark:bg-white/5">
          <p className="text-slate-500 dark:text-slate-400">No hospitals found matching "{searchQuery}"</p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-3 text-sm font-semibold text-sky-600 hover:text-sky-500 dark:text-sky-400"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}

export default HospitalsPage;
