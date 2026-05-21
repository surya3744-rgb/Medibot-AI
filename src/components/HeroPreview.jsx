import { heroPreviewHighlights, heroPreviewMessages } from '../data/appData';

function HeroPreview() {
  return (
    <div className="animate-float rounded-[2rem] border border-slate-200/70 bg-slate-950 p-1 shadow-[0_40px_100px_-46px_rgba(15,23,42,0.85)] dark:border-white/10">
      <div className="overflow-hidden rounded-[1.8rem] bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.18),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.16),transparent_30%),linear-gradient(to_bottom,rgba(15,23,42,1),rgba(2,6,23,0.98))] p-5 text-white">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                Care console
              </p>
              <p className="mt-1 text-sm font-semibold text-white">MediBot AI</p>
            </div>
          </div>

          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-300">
            Live triage
          </div>
        </div>

        <div className="mt-5 rounded-[1.6rem] border border-white/10 bg-white/5 p-4 backdrop-blur">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                Conversation preview
              </p>
              <p className="mt-2 text-lg font-semibold tracking-tight text-white">
                Calm, SaaS-grade patient messaging
              </p>
            </div>

            <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-right sm:block">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                Response
              </p>
              <p className="mt-1 text-sm font-semibold text-white">Guided mode</p>
            </div>
          </div>

          <div className="mt-5 space-y-3 rounded-[1.5rem] bg-slate-950/45 p-4 ring-1 ring-white/8">
            {heroPreviewMessages.map((message) => {
              const isUser = message.sender === 'user';

              return (
                <div
                  key={message.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-3xl px-4 py-3 text-sm leading-6 shadow-sm ${
                      isUser
                        ? 'rounded-br-md bg-gradient-to-r from-sky-500 to-emerald-500 text-white shadow-[0_18px_36px_-20px_rgba(14,165,233,0.75)]'
                        : 'rounded-bl-md border border-white/10 bg-white/8 text-slate-100 backdrop-blur'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {heroPreviewHighlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-sky-400/30 hover:text-white"
              >
                {highlight}
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                Response experience
              </p>
              <p className="mt-2 text-base font-semibold tracking-tight text-white">
                Quick actions and readable replies
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                UI feel
              </p>
              <p className="mt-2 text-base font-semibold tracking-tight text-white">
                Structured like a premium SaaS product
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroPreview;
