import { memo } from 'react';

function QuickActions({ actions, onSelect, disabled }) {
  return (
    <div className="app-scrollbar flex gap-2 overflow-x-auto pb-1">
      {actions.map((action) => (
        <button
          key={action}
          type="button"
          onClick={() => onSelect(action)}
          disabled={disabled}
          className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-slate-200/80 bg-white/82 px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700 hover:shadow-[0_14px_28px_-18px_rgba(14,165,233,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-sky-500/20 dark:hover:text-sky-300 dark:focus-visible:ring-offset-slate-950"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500" />
          <span>{action}</span>
        </button>
      ))}
    </div>
  );
}

export default memo(QuickActions);
