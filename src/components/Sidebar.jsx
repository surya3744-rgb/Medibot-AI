import { useEffect } from 'react';

const iconClassName = 'h-5 w-5 flex-shrink-0';

const iconMap = {
  home: (
    <svg
      viewBox="0 0 24 24"
      className={iconClassName}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 10.5 9-7 9 7" />
      <path d="M5 9.5V20h14V9.5" />
      <path d="M9 20v-6h6v6" />
    </svg>
  ),
  chat: (
    <svg
      viewBox="0 0 24 24"
      className={iconClassName}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 10h10" />
      <path d="M7 14h6" />
      <path d="M5 19.5 7.2 17H19a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H5A2 2 0 0 0 3 6v9a2 2 0 0 0 2 2Z" />
    </svg>
  ),
  reminders: (
    <svg
      viewBox="0 0 24 24"
      className={iconClassName}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <path d="M3.5 9.5h17" />
      <rect x="3" y="4.5" width="18" height="16.5" rx="2.5" />
      <path d="M8.5 13h3" />
      <path d="M8.5 16.5h7" />
    </svg>
  ),
  hospitals: (
    <svg
      viewBox="0 0 24 24"
      className={iconClassName}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 21V6.5A2.5 2.5 0 0 1 8.5 4H15" />
      <path d="M15 21V11.5A2.5 2.5 0 0 1 17.5 9H18a2 2 0 0 1 2 2V21" />
      <path d="M10.5 8.5v4" />
      <path d="M8.5 10.5h4" />
      <path d="M4 21h16" />
    </svg>
  ),
  services: (
    <svg
      viewBox="0 0 24 24"
      className={iconClassName}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2v4" />
      <path d="m6.8 15-3.5 2" />
      <path d="m20.7 17-3.5-2" />
      <path d="M6.5 8.5 3 6.5" />
      <path d="m21 6.5-3.5 2" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  ),
  'medical-history': (
    <svg
      viewBox="0 0 24 24"
      className={iconClassName}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6" />
      <path d="M12 18v-6" />
      <path d="M9 15h6" />
    </svg>
  ),
  profile: (
    <svg
      viewBox="0 0 24 24"
      className={iconClassName}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </svg>
  ),
};

function LogoMark() {
  return (
    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500 text-white shadow-[0_18px_44px_-22px_rgba(14,165,233,0.7)]">
      <div className="absolute inset-[1px] rounded-[15px] bg-white/10" />
      <svg
        viewBox="0 0 24 24"
        className="relative h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 4v16" />
        <path d="M4 12h16" />
      </svg>
    </div>
  );
}

function CloseIcon() {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function Sidebar({ items, activePage, isOpen, onClose, onNavigate }) {
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/55 backdrop-blur-sm transition duration-300 md:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[19rem] flex-col px-3 py-3 transition-transform duration-300 md:sticky md:top-0 md:h-screen md:translate-x-0 md:px-4 md:py-4 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary navigation"
      >
        <div className="flex h-full flex-col overflow-y-auto rounded-[2rem] border border-white/70 bg-white/72 p-5 shadow-[0_28px_90px_-42px_rgba(15,23,42,0.55)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/78">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <LogoMark />

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_6px_rgba(16,185,129,0.16)]" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sky-500">
                    AI Healthcare
                  </p>
                </div>

                <h2 className="mt-2 text-lg font-semibold tracking-tight text-slate-950 dark:text-white">
                  MediBot AI
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Premium care guidance with a modern conversational workflow.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/70 text-slate-600 transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:focus-visible:ring-offset-slate-950 md:hidden"
              aria-label="Close navigation"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="mt-8 rounded-[1.5rem] border border-slate-200/80 bg-slate-50/85 p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400 dark:text-slate-500">
                  Workspace mode
                </p>
                <p className="mt-2 text-sm font-semibold text-slate-800 dark:text-white">
                  Patient-facing support
                </p>
              </div>

              <div className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                Live
              </div>
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
              Refined spacing, fast actions, and calm health-tech visuals built for trust.
            </p>
          </div>

          <div className="mt-8">
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-slate-400 dark:text-slate-500">
              Navigation
            </p>

            <nav className="space-y-1.5">
              {items.map((item) => {
                const isActive = item.id === activePage;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`group flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 ${
                      isActive
                        ? 'bg-slate-950 text-white shadow-[0_22px_50px_-28px_rgba(15,23,42,0.85)] dark:bg-white dark:text-slate-950'
                        : 'text-slate-600 hover:-translate-y-0.5 hover:bg-white/90 hover:text-slate-950 hover:shadow-sm dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white'
                    }`}
                    aria-pressed={isActive}
                  >
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl transition ${
                        isActive
                          ? 'bg-white/10 text-white dark:bg-slate-900 dark:text-white'
                          : 'bg-slate-100 text-slate-500 group-hover:bg-sky-50 group-hover:text-sky-600 dark:bg-white/5 dark:text-slate-400 dark:group-hover:bg-sky-500/10 dark:group-hover:text-sky-300'
                      }`}
                    >
                      {iconMap[item.id]}
                    </span>

                    <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
                      <span className="truncate">{item.label}</span>
                      <span
                        className={`text-xs transition ${
                          isActive
                            ? 'text-white/70 dark:text-slate-500'
                            : 'text-slate-300 group-hover:text-sky-400 dark:text-slate-600'
                        }`}
                      >
                        →
                      </span>
                    </div>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto rounded-[1.75rem] border border-emerald-100/90 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-5 shadow-[0_20px_44px_-28px_rgba(14,165,233,0.35)] dark:border-emerald-500/10 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/10">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-950 dark:text-white">
                Daily wellness tip
              </p>
              <span className="rounded-full border border-white/70 bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-400">
                Updated
              </span>
            </div>

            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Rest, hydration, and consistent follow-up questions make the conversation feel more useful and more human.
            </p>

            <div className="mt-4 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 text-sm font-medium text-emerald-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-emerald-300">
              Need urgent care? Contact local emergency services immediately.
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
