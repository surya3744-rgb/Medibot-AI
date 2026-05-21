function Loader() {
  return (
    <div className="animate-fade-up flex items-end gap-3" role="status" aria-live="polite">
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/85 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-sky-300">
        AI
      </div>

      <div className="rounded-[1.6rem] rounded-bl-md border border-slate-200/80 bg-white/88 px-4 py-3.5 shadow-[0_16px_34px_-24px_rgba(15,23,42,0.28)] backdrop-blur dark:border-white/10 dark:bg-white/6 dark:text-slate-100">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
          MediBot AI
        </p>
        <div className="mt-2 flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-current [animation-delay:-0.1s]" />
          <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-current" />
          <span className="ml-2 text-sm">Bot is typing...</span>
        </div>
      </div>
    </div>
  );
}

export default Loader;
