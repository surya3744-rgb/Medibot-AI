function InfoPage({ title, description, items, actionLabel, onAction }) {
  return (
    <div className="space-y-6 lg:space-y-8">
      <section className="relative overflow-hidden rounded-[2.1rem] border border-white/70 bg-white/78 p-6 shadow-[0_30px_90px_-44px_rgba(15,23,42,0.48)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76 sm:p-8">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-72 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.16),transparent_55%)] dark:bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.12),transparent_55%)]" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600 dark:text-sky-400">
              Care overview
            </p>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
              {description}
            </p>
          </div>

          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_24px_44px_-24px_rgba(14,165,233,0.72)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_28px_52px_-24px_rgba(14,165,233,0.82)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
          >
            {actionLabel}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="group rounded-[1.8rem] border border-white/70 bg-white/78 p-6 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-sky-200 hover:shadow-[0_34px_80px_-40px_rgba(14,165,233,0.25)] dark:border-white/10 dark:bg-slate-950/74 dark:hover:border-sky-500/20"
          >
            <div className="inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:border-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-300">
              {item.meta}
            </div>

            <h2 className="mt-6 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {item.detail}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-sky-600 transition duration-200 group-hover:gap-3 dark:text-sky-300">
              View details
              <span aria-hidden="true">→</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export default InfoPage;
