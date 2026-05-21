import { useState, useEffect } from 'react';
import { reminderItems } from '../data/appData';

const categoryColors = {
  Medication: { border: 'border-sky-200', bg: 'bg-sky-50', text: 'text-sky-700', darkBorder: 'dark:border-sky-500/20', darkBg: 'dark:bg-sky-500/10', darkText: 'dark:text-sky-300', activeBg: 'bg-sky-500', checkBg: 'bg-sky-100', checkBorder: 'border-sky-300', checkText: 'text-sky-600' },
  Wellness: { border: 'border-emerald-200', bg: 'bg-emerald-50', text: 'text-emerald-700', darkBorder: 'dark:border-emerald-500/20', darkBg: 'dark:bg-emerald-500/10', darkText: 'dark:text-emerald-300', activeBg: 'bg-emerald-500', checkBg: 'bg-emerald-100', checkBorder: 'border-emerald-300', checkText: 'text-emerald-600' },
  Diagnostics: { border: 'border-amber-200', bg: 'bg-amber-50', text: 'text-amber-700', darkBorder: 'dark:border-amber-500/20', darkBg: 'dark:bg-amber-500/10', darkText: 'dark:text-amber-300', activeBg: 'bg-amber-500', checkBg: 'bg-amber-100', checkBorder: 'border-amber-300', checkText: 'text-amber-600' },
  Assurance: { border: 'border-purple-200', bg: 'bg-purple-50', text: 'text-purple-700', darkBorder: 'dark:border-purple-500/20', darkBg: 'dark:bg-purple-500/10', darkText: 'dark:text-purple-300', activeBg: 'bg-purple-500', checkBg: 'bg-purple-100', checkBorder: 'border-purple-300', checkText: 'text-purple-600' },
};

const categoryIcons = {
  Medication: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
    </svg>
  ),
  Wellness: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  ),
  Diagnostics: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  Assurance: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
};

function RemindersPage({ onStartChat }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const categories = ['all', 'Medication', 'Wellness', 'Diagnostics', 'Assurance'];

  // Load completed state from localStorage
  const [completedItems, setCompletedItems] = useState(() => {
    try {
      const stored = window.localStorage.getItem('medibot-completed-reminders');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  // Save to localStorage whenever completedItems changes
  useEffect(() => {
    try {
      window.localStorage.setItem('medibot-completed-reminders', JSON.stringify(completedItems));
    } catch {
      // Ignore storage errors
    }
  }, [completedItems]);

  const toggleCompleted = (title) => {
    setCompletedItems(prev => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  const filteredReminders = activeCategory === 'all'
    ? reminderItems
    : reminderItems.filter((item) => item.category === activeCategory);

  const doneCount = reminderItems.filter((r) => completedItems[r.title]).length;
  const pendingCount = reminderItems.length - doneCount;
  const medDone = reminderItems.filter((r) => r.category === 'Medication' && completedItems[r.title]).length;
  const wellnessDone = reminderItems.filter((r) => r.category === 'Wellness' && completedItems[r.title]).length;
  const diagDone = reminderItems.filter((r) => r.category === 'Diagnostics' && completedItems[r.title]).length;
  const assureDone = reminderItems.filter((r) => r.category === 'Assurance' && completedItems[r.title]).length;

  const completionPercent = Math.round((doneCount / reminderItems.length) * 100);

  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="relative overflow-hidden rounded-[2.1rem] border border-white/70 bg-white/78 p-6 shadow-[0_30px_90px_-44px_rgba(15,23,42,0.48)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76 sm:p-8">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-72 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.18),transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.12),transparent_55%)]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700 dark:border-purple-500/10 dark:bg-purple-500/10 dark:text-purple-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_5px_rgba(16,185,129,0.16)]" />
              Medical assurance & reminders
            </div>
            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Health Reminders
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
              Track your daily health tasks. Check off completed items and stay on top of what still needs to be done.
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

      {/* Progress bar + stats */}
      <div className="rounded-[2rem] border border-white/70 bg-white/78 p-6 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/74">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Today's Progress</h3>
          <span className="text-sm font-bold text-emerald-600 dark:text-emerald-300">{completionPercent}% complete</span>
        </div>
        <div className="h-3 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 via-emerald-500 to-emerald-400 transition-all duration-700 ease-out"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-4 mt-5">
          <div className="rounded-2xl border border-sky-100 bg-sky-50/80 px-4 py-3 dark:border-sky-500/10 dark:bg-sky-500/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-500 dark:text-sky-400">Medication</p>
            <p className="mt-1 text-lg font-bold text-sky-700 dark:text-sky-300">{medDone}/{reminderItems.filter(r => r.category === 'Medication').length}</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/80 px-4 py-3 dark:border-emerald-500/10 dark:bg-emerald-500/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-500 dark:text-emerald-400">Wellness</p>
            <p className="mt-1 text-lg font-bold text-emerald-700 dark:text-emerald-300">{wellnessDone}/{reminderItems.filter(r => r.category === 'Wellness').length}</p>
          </div>
          <div className="rounded-2xl border border-amber-100 bg-amber-50/80 px-4 py-3 dark:border-amber-500/10 dark:bg-amber-500/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-500 dark:text-amber-400">Diagnostics</p>
            <p className="mt-1 text-lg font-bold text-amber-700 dark:text-amber-300">{diagDone}/{reminderItems.filter(r => r.category === 'Diagnostics').length}</p>
          </div>
          <div className="rounded-2xl border border-purple-100 bg-purple-50/80 px-4 py-3 dark:border-purple-500/10 dark:bg-purple-500/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-500 dark:text-purple-400">Assurance</p>
            <p className="mt-1 text-lg font-bold text-purple-700 dark:text-purple-300">{assureDone}/{reminderItems.filter(r => r.category === 'Assurance').length}</p>
          </div>
        </div>
        <div className="flex items-center gap-6 mt-4 text-sm">
          <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-300 font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {doneCount} Done
          </span>
          <span className="flex items-center gap-1.5 text-orange-500 dark:text-orange-300 font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {pendingCount} Pending
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-2xl border px-4 py-2 text-sm font-medium capitalize transition duration-200 ${
              activeCategory === cat
                ? 'border-purple-200 bg-purple-500 text-white shadow-sm'
                : 'border-slate-200/80 bg-white/80 text-slate-600 hover:-translate-y-0.5 hover:border-purple-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            {cat === 'all' ? 'All' : cat}
          </button>
        ))}
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filteredReminders.map((item) => {
          const colors = categoryColors[item.category] || categoryColors.Medication;
          const isDone = completedItems[item.title];

          return (
            <article
              key={item.title}
              className={`group rounded-[1.85rem] border backdrop-blur-xl transition duration-300 dark:border-white/10 dark:bg-slate-950/74 ${
                isDone
                  ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-500/20 dark:bg-emerald-500/5'
                  : 'border-white/70 bg-white/78 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] hover:-translate-y-1.5 hover:border-purple-200 hover:shadow-[0_34px_80px_-40px_rgba(16,185,129,0.25)] dark:hover:border-purple-500/20'
              }`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <div className={`inline-flex items-center gap-1.5 rounded-full border ${colors.border} ${colors.bg} px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${colors.text} ${colors.darkBorder} ${colors.darkBg} ${colors.darkText}`}>
                    {categoryIcons[item.category]}
                    {item.category}
                  </div>
                  <div className="inline-flex rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                    {item.meta}
                  </div>
                </div>

                <h2 className={`mt-5 text-xl font-semibold tracking-tight ${isDone ? 'text-slate-400 line-through dark:text-slate-500' : 'text-slate-950 dark:text-white'}`}>
                  {item.title}
                </h2>
                <p className={`mt-3 text-sm leading-7 ${isDone ? 'text-slate-400 dark:text-slate-500' : 'text-slate-600 dark:text-slate-300'}`}>
                  {item.detail}
                </p>

                {item.category === 'Assurance' && !isDone && (
                  <div className="mt-4 rounded-2xl border border-purple-100 bg-purple-50/80 px-3 py-2 dark:border-purple-500/10 dark:bg-purple-500/10">
                    <p className="text-[11px] font-medium text-purple-600 dark:text-purple-300">
                      Medical assurance task — keep your health coverage and preventive care on schedule.
                    </p>
                  </div>
                )}

                {/* Completed badge */}
                {isDone && (
                  <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 dark:border-emerald-500/20 dark:bg-emerald-500/10 flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      Completed — well done!
                    </p>
                  </div>
                )}

                {/* Mark as done / undo button */}
                <button
                  type="button"
                  onClick={() => toggleCompleted(item.title)}
                  className={`mt-5 w-full py-2.5 rounded-2xl text-sm font-semibold transition duration-200 flex items-center justify-center gap-2 ${
                    isDone
                      ? 'border border-slate-200 bg-white text-slate-500 hover:bg-red-50 hover:text-red-500 hover:border-red-200 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:bg-red-500/10 dark:hover:text-red-300 dark:hover:border-red-500/20'
                      : `${colors.activeBg} text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md`
                  }`}
                >
                  {isDone ? (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                      </svg>
                      Undo — mark as pending
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Mark as done
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* All done message */}
      {doneCount === reminderItems.length && (
        <div className="rounded-[2rem] border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 to-sky-50 p-8 text-center dark:border-emerald-500/20 dark:from-emerald-500/10 dark:to-sky-500/10">
          <div className="text-5xl mb-3">🎉</div>
          <h3 className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">All reminders completed!</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">Great job staying on top of your health. Check back tomorrow for your next set of reminders.</p>
          <button
            type="button"
            onClick={() => setCompletedItems({})}
            className="mt-4 px-6 py-2.5 rounded-2xl border border-emerald-200 bg-white text-emerald-700 font-semibold text-sm hover:bg-emerald-50 transition dark:border-emerald-500/20 dark:bg-white/5 dark:text-emerald-300"
          >
            Reset all reminders
          </button>
        </div>
      )}
    </div>
  );
}

export default RemindersPage;
