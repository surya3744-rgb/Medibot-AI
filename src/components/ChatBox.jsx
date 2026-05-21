import { useEffect, useRef } from 'react';
import Loader from './Loader';
import MessageBubble from './MessageBubble';
import QuickActions from './QuickActions';

function SendIcon() {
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
      <path d="M22 2 11 13" />
      <path d="m22 2-7 20-4-9-9-4Z" />
    </svg>
  );
}

function ChatBox({
  messages,
  inputValue,
  isTyping,
  quickQuestions,
  onInputChange,
  onQuickQuestion,
  onSend,
}) {
  const messagesEndRef = useRef(null);
  const canSend = inputValue.trim().length > 0 && !isTyping;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isTyping, messages.length]);

  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 shadow-[0_30px_100px_-48px_rgba(15,23,42,0.52)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76">
      <div className="border-b border-slate-200/80 px-5 py-5 dark:border-white/10 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500 text-sm font-semibold text-white shadow-[0_20px_44px_-24px_rgba(14,165,233,0.72)]">
              MB
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">
                  Live AI support
                </p>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:border-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Online now
                </span>
              </div>

              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">
                MediBot Consultation
              </h2>
              <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
                Ask about symptoms, care guidance, reminders, or appointment support in a cleaner, more conversational workspace.
              </p>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm dark:border-white/10 dark:bg-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                Response mode
              </p>
              <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                Guided conversation
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-sm shadow-sm dark:border-white/10 dark:bg-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
                Visual feel
              </p>
              <p className="mt-2 font-semibold text-slate-900 dark:text-white">
                Premium SaaS polish
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-white/10">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-400 dark:text-slate-500">
              Suggested prompts
            </span>
            <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
          </div>

          <QuickActions
            actions={quickQuestions}
            onSelect={onQuickQuestion}
            disabled={isTyping}
          />
        </div>
      </div>

      <div
        className="app-scrollbar h-[calc(100dvh-22rem)] min-h-[22rem] max-h-[34rem] overflow-y-auto bg-[linear-gradient(to_bottom,rgba(248,250,252,0.7),rgba(255,255,255,0.42))] px-5 py-6 dark:bg-[linear-gradient(to_bottom,rgba(15,23,42,0.28),rgba(2,6,23,0.1))] sm:px-6"
        role="log"
        aria-live="polite"
        aria-relevant="additions text"
        aria-label="Conversation with MediBot AI"
      >
        <div className="space-y-5">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              sender={message.sender}
              text={message.text}
              time={message.time}
            />
          ))}

          {isTyping && <Loader />}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <form
        className="border-t border-slate-200/80 px-5 py-5 dark:border-white/10 sm:px-6"
        onSubmit={(event) => {
          event.preventDefault();
          onSend();
        }}
      >
        <label htmlFor="chat-message" className="sr-only">
          Describe your symptoms or ask MediBot AI for help
        </label>

        <div className="rounded-[1.8rem] border border-slate-200/80 bg-slate-50/90 p-3 shadow-[0_18px_48px_-32px_rgba(15,23,42,0.25)] transition duration-200 focus-within:border-sky-300 focus-within:bg-white dark:border-white/10 dark:bg-white/5 dark:focus-within:border-sky-500/20">
          <div className="flex items-center gap-3">
            <input
              id="chat-message"
              type="text"
              value={inputValue}
              onChange={(event) => onInputChange(event.target.value)}
              placeholder="Describe your symptoms or ask for support..."
              autoComplete="off"
              className="flex-1 bg-transparent px-2 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
              aria-label="Message MediBot AI"
            />

            <button
              type="submit"
              disabled={!canSend}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 px-4 text-sm font-semibold text-white shadow-[0_22px_40px_-24px_rgba(14,165,233,0.7)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_26px_44px_-22px_rgba(14,165,233,0.78)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-slate-950"
              aria-label="Send message"
            >
              <SendIcon />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-2 border-t border-slate-200/80 pt-3 text-xs text-slate-400 dark:border-white/10 dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>For emergencies, contact local emergency services immediately.</p>
            <p className="font-medium text-slate-500 dark:text-slate-400">
              Calm, polished, and easy to scan
            </p>
          </div>
        </div>
      </form>
    </section>
  );
}

export default ChatBox;
