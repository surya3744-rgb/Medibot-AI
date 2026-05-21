import { formatDashboardDate } from '../utils/formatters';

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5" />
      <path d="M12 19.5V22" />
      <path d="M4.93 4.93l1.77 1.77" />
      <path d="M17.3 17.3l1.77 1.77" />
      <path d="M2 12h2.5" />
      <path d="M19.5 12H22" />
      <path d="M4.93 19.07l1.77-1.77" />
      <path d="M17.3 6.7l1.77-1.77" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

function Navbar({ currentLabel, darkMode, isLoggedIn, userName, onSignIn, onToggleDarkMode, onToggleSidebar }) {
  return (
    <header className="sticky top-0 z-20 px-4 pb-3 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-4 rounded-[1.75rem] border border-white/70 bg-white/72 px-4 py-4 shadow-[0_24px_80px_-36px_rgba(15,23,42,0.5)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/72 sm:px-5">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/85 text-slate-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:text-sky-300 dark:focus-visible:ring-offset-slate-950 md:hidden"
            aria-label="Open navigation"
          >
            <MenuIcon />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_6px_rgba(16,185,129,0.18)]" />
              <p className="truncate text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
                MediBot AI Workspace
              </p>
            </div>

            <div className="mt-1 flex min-w-0 items-center gap-2">
              <h1 className="truncate text-xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-2xl">
                {currentLabel}
              </h1>
              <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 sm:inline-flex">
                Premium UI
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-3 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 shadow-sm dark:border-white/10 dark:bg-white/5 lg:flex">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400 dark:text-slate-500">
                Session
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-100">
                Health-tech interface
              </p>
            </div>

            <div className="h-8 w-px bg-slate-200 dark:bg-white/10" />

            <div className="text-right">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400 dark:text-slate-500">
                Today
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-100">
                {formatDashboardDate()}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="inline-flex h-11 items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/85 px-4 text-sm font-medium text-slate-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:text-sky-300 dark:focus-visible:ring-offset-slate-950"
            aria-label="Toggle dark mode"
            aria-pressed={darkMode}
          >
            {darkMode ? <SunIcon /> : <MoonIcon />}
            <span className="hidden sm:inline">{darkMode ? 'Light mode' : 'Dark mode'}</span>
          </button>

          {isLoggedIn ? (
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-200/80 bg-emerald-50/80 px-3 py-2 dark:border-emerald-500/10 dark:bg-emerald-500/10">
              <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-xs font-bold text-white">
                {userName?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <span className="hidden text-sm font-medium text-emerald-700 dark:text-emerald-300 sm:inline">
                {userName}
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_16px_32px_-20px_rgba(14,165,233,0.6)] transition duration-200 hover:-translate-y-0.5"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
