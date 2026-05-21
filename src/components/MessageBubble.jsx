import { memo } from 'react';

const SECTION_LABELS = ['Concern', 'Problem', 'Conclusion', 'Emergency'];
const SECTION_PATTERN = /\*{0,2}(Concern|Problem|Conclusion|Emergency):\*{0,2}/gi;

function parseMessageSections(text) {
  const matches = [...text.matchAll(SECTION_PATTERN)];

  if (!matches.length) {
    return [];
  }

  return matches
    .map((match, index) => {
      const nextMatch = matches[index + 1];
      const label = SECTION_LABELS.find(
        (sectionLabel) => sectionLabel.toLowerCase() === match[1].toLowerCase(),
      );
      const content = text
        .slice(match.index + match[0].length, nextMatch?.index ?? text.length)
        .trim();

      return label && content ? { label, content } : null;
    })
    .filter(Boolean);
}

function MessageText({ isUser, text }) {
  const sections = !isUser ? parseMessageSections(text) : [];

  if (sections.length) {
    return (
      <div className="space-y-3 text-sm leading-7">
        {sections.map((section) => (
          <section key={section.label} className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-600 dark:text-sky-300">
              {section.label}
            </p>
            <p className="break-words text-slate-700 dark:text-slate-100">
              {section.content}
            </p>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2 text-sm leading-7">
      {text.split(/\n+/).map((paragraph) => (
        <p key={paragraph} className="break-words">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function MessageBubble({ sender, text, time }) {
  const isUser = sender === 'user';

  return (
    <div
      className={`animate-fade-up flex items-end gap-3 ${
        isUser ? 'justify-end' : 'justify-start'
      }`}
    >
      {!isUser && (
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200/80 bg-white/85 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-sky-300">
          AI
        </div>
      )}

      <div className={`max-w-[85%] sm:max-w-[78%] ${isUser ? 'text-right' : 'text-left'}`}>
        <div
          className={`rounded-[1.6rem] px-4 py-3.5 shadow-sm ${
            isUser
              ? 'rounded-br-md bg-gradient-to-r from-sky-500 to-emerald-500 text-white shadow-[0_22px_40px_-26px_rgba(14,165,233,0.78)]'
              : 'rounded-bl-md border border-slate-200/80 bg-white/88 text-slate-800 shadow-[0_16px_34px_-24px_rgba(15,23,42,0.28)] backdrop-blur dark:border-white/10 dark:bg-white/6 dark:text-slate-100'
          }`}
        >
          <MessageText isUser={isUser} text={text} />
        </div>

        <p
          className={`mt-2 px-1 text-[11px] font-medium uppercase tracking-[0.18em] ${
            isUser ? 'text-slate-400 dark:text-slate-500' : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          {isUser ? 'You' : 'MediBot AI'} | {time}
        </p>
      </div>

      {isUser && (
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-100/90 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          You
        </div>
      )}
    </div>
  );
}

export default memo(MessageBubble);
