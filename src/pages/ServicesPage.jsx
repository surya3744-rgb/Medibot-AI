import { useState } from 'react';
import { serviceItems, bodyPartDiseases } from '../data/appData';

function ServicesPage({ onStartChat, onViewMedicalHistory }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedService, setExpandedService] = useState(null);

  const filters = ['all', 'emergency', 'consultation', 'diagnostics', 'wellness', 'specialist'];

  const filteredItems = activeFilter === 'all'
    ? serviceItems
    : serviceItems.filter((item) => item.category === activeFilter);

  const getRelatedDiseases = (bodyPartName) => {
    const part = bodyPartDiseases.find(p => p.bodyPart === bodyPartName);
    return part ? part.diseases : [];
  };

  const getRelatedIcon = (bodyPartName) => {
    const part = bodyPartDiseases.find(p => p.bodyPart === bodyPartName);
    return part ? part.icon : '🏥';
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="relative overflow-hidden rounded-[2.1rem] border border-white/70 bg-white/78 p-6 shadow-[0_30px_90px_-44px_rgba(15,23,42,0.48)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76 sm:p-8">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-72 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18),transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.12),transparent_55%)]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 dark:border-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_5px_rgba(16,185,129,0.16)]" />
              Comprehensive care network
            </div>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Healthcare Services
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
              Browse our curated healthcare services — from emergency care to specialist consultations. Tap "Learn more" to explore related diseases and conditions.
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

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => { setActiveFilter(filter); setExpandedService(null); }}
            className={`rounded-2xl border px-4 py-2 text-sm font-medium capitalize transition duration-200 ${
              activeFilter === filter
                ? 'border-sky-200 bg-sky-500 text-white shadow-sm'
                : 'border-slate-200/80 bg-white/80 text-slate-600 hover:-translate-y-0.5 hover:border-sky-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((service) => {
          const isExpanded = expandedService === service.title;
          const relatedDiseases = getRelatedDiseases(service.relatedBodyPart);
          const relatedIcon = getRelatedIcon(service.relatedBodyPart);

          return (
            <article
              key={service.title}
              className={`group rounded-[1.85rem] border bg-white/78 backdrop-blur-xl transition duration-300 dark:bg-slate-950/74 ${
                isExpanded
                  ? 'border-sky-200 shadow-[0_34px_80px_-40px_rgba(14,165,233,0.25)] dark:border-sky-500/20 col-span-1 sm:col-span-2 xl:col-span-3'
                  : 'border-white/70 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] hover:-translate-y-1.5 hover:border-emerald-200 hover:shadow-[0_34px_80px_-40px_rgba(16,185,129,0.25)] dark:border-white/10 dark:hover:border-emerald-500/20'
              }`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div className="inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:border-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-300">
                    {service.badge}
                  </div>
                  <span className="rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-500">
                    {service.category}
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                  {service.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {service.detail}
                </p>

                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedService(isExpanded ? null : service.title)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-sky-600 transition duration-200 hover:gap-3 dark:text-sky-300"
                  >
                    Learn more
                    <svg className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {onViewMedicalHistory && (
                    <button
                      type="button"
                      onClick={() => onViewMedicalHistory(service.relatedBodyPart)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-600 transition duration-200 hover:gap-2.5 dark:text-purple-300"
                    >
                      {relatedIcon} View conditions
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Expanded: Related diseases from Medical History */}
              {isExpanded && (
                <div className="border-t border-slate-100 dark:border-white/10 px-6 pb-6 pt-5">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl">{relatedIcon}</span>
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
                      Related conditions in {service.relatedBodyPart}
                    </h3>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {relatedDiseases.map(disease => (
                      <div
                        key={disease.name}
                        className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 dark:border-white/10 dark:bg-white/5"
                      >
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h4 className="font-semibold text-sm text-slate-800 dark:text-white">{disease.name}</h4>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            disease.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                            disease.severity === 'Serious' ? 'bg-orange-100 text-orange-700' :
                            disease.severity === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {disease.severity}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{disease.description}</p>
                        <button
                          type="button"
                          onClick={() => onStartChat && onStartChat(disease.chatQuery)}
                          className="mt-3 text-xs font-medium text-sky-600 hover:text-sky-700 dark:text-sky-300 flex items-center gap-1"
                        >
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                          </svg>
                          Ask AI
                        </button>
                      </div>
                    ))}
                  </div>
                  {onViewMedicalHistory && (
                    <button
                      type="button"
                      onClick={() => onViewMedicalHistory(service.relatedBodyPart)}
                      className="mt-4 w-full py-3 rounded-2xl border-2 border-dashed border-sky-200 text-sm font-semibold text-sky-600 hover:bg-sky-50 hover:border-sky-300 transition dark:border-sky-500/20 dark:text-sky-300 dark:hover:bg-sky-500/10"
                    >
                      View all {service.relatedBodyPart} conditions in Medical History →
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default ServicesPage;
