import HeroPreview from '../components/HeroPreview';
import { featureCards, heroStats } from '../data/appData';

const heroBullets = [
  'Symptom guidance in seconds',
  'Healthcare-first visual trust cues',
  'Responsive workspace for desktop and mobile',
];

function LandingPage({ onStartChat }) {
  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="relative overflow-hidden rounded-[2.25rem] border border-white/70 bg-white/78 p-6 shadow-[0_30px_100px_-46px_rgba(15,23,42,0.5)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76 sm:p-8 xl:p-10">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[28rem] bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.18),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.16),transparent_45%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.14),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.12),transparent_45%)]" />
        <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-sky-200/40 blur-3xl dark:bg-sky-500/10" />

        <div className="relative grid gap-10 xl:grid-cols-[minmax(0,1.02fr)_30rem] xl:items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 shadow-sm dark:border-sky-500/10 dark:bg-sky-500/10 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_5px_rgba(16,185,129,0.16)]" />
              Premium AI healthcare support
            </div>

            <h1 className="mt-7 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-slate-950 dark:text-white sm:text-5xl xl:text-[3.8rem]">
              Your 24/7 Health Assistant
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              MediBot AI pairs modern health-tech clarity with a calm conversational experience, giving patients a premium interface for symptom guidance, reminders, and care navigation.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {heroBullets.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition duration-200 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" />
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onStartChat}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_24px_44px_-24px_rgba(14,165,233,0.7)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_28px_50px_-24px_rgba(14,165,233,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              >
                Start Chat
                <span aria-hidden="true">→</span>
              </button>

              <div className="inline-flex items-center justify-center rounded-2xl border border-slate-200/80 bg-white/80 px-5 py-3.5 text-sm font-medium text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                Designed like a premium care product
              </div>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-[1.5rem] border border-slate-200/80 bg-white/82 px-4 py-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-500/20"
                >
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-2 text-base font-semibold tracking-tight text-slate-950 dark:text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <HeroPreview />
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {featureCards.map((feature, index) => (
          <article
            key={feature.title}
            className="group rounded-[1.85rem] border border-white/70 bg-white/78 p-6 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.45)] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-sky-200 hover:shadow-[0_34px_84px_-42px_rgba(14,165,233,0.28)] dark:border-white/10 dark:bg-slate-950/74 dark:hover:border-sky-500/20"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition duration-300 group-hover:scale-105 group-hover:bg-sky-50 group-hover:text-sky-600 dark:bg-emerald-500/10 dark:text-emerald-300 dark:group-hover:bg-sky-500/10 dark:group-hover:text-sky-300">
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14" />
                  <path d="M5 12h14" />
                </svg>
              </div>

              <span className="rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400 dark:border-white/10 dark:bg-white/5 dark:text-slate-500">
                0{index + 1}
              </span>
            </div>

            <h3 className="mt-8 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
              {feature.title}
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {feature.description}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-600 transition duration-200 group-hover:gap-3 dark:text-sky-300">
              Explore the flow
              <span aria-hidden="true">→</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default LandingPage;
