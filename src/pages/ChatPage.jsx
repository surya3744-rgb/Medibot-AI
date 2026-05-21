import { useEffect, useRef, useState } from 'react';
import ChatBox from '../components/ChatBox';
import { sendChatMessage } from '../api/chat';
import {
  careSnapshotCards,
  hospitalSupportCards,
  quickQuestions,
} from '../data/appData';
import { createMessage, getInitialMessages } from '../utils/chatbot';

function ChatPage({ initialQuery = null }) {
  const [messages, setMessages] = useState(getInitialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const nextMessageIdRef = useRef(1);
  const handledInitialQueryRef = useRef(null);

  const getNextMessageId = (sender) => {
    nextMessageIdRef.current += 1;
    return `message-${sender}-${nextMessageIdRef.current}`;
  };

  const queueBotReply = async (userMessage) => {
    setIsTyping(true);

    try {
      const aiResponse = await sendChatMessage(userMessage);
      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage(getNextMessageId('bot'), 'bot', aiResponse),
      ]);
    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        'MediBot AI could not reach the backend right now. Please try again after signing in or starting the API server.';

      setMessages((currentMessages) => [
        ...currentMessages,
        createMessage(getNextMessageId('bot'), 'bot', errorMessage),
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = (presetMessage) => {
    const nextMessage = (presetMessage ?? inputValue).trim();

    if (!nextMessage || isTyping) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      createMessage(getNextMessageId('user'), 'user', nextMessage),
    ]);
    setInputValue('');
    queueBotReply(nextMessage);
  };

  useEffect(() => {
    const nextInitialQuery = initialQuery?.trim();

    if (
      !nextInitialQuery ||
      isTyping ||
      handledInitialQueryRef.current === nextInitialQuery
    ) {
      return;
    }

    handledInitialQueryRef.current = nextInitialQuery;
    handleSend(nextInitialQuery);
  }, [initialQuery, isTyping]);

  return (
    <div className="space-y-5">
      <section className="rounded-[2rem] border border-white/70 bg-white/78 p-5 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/76 sm:p-6">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 dark:border-sky-500/10 dark:bg-sky-500/10 dark:text-sky-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_5px_rgba(16,185,129,0.16)]" />
              Premium conversation workspace
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
              Chat with MediBot AI
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
              A more product-grade healthcare chat experience with guided prompts, refined panel spacing, and premium messaging polish.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 xl:min-w-[24rem]">
            <div className="rounded-[1.4rem] border border-slate-200/80 bg-white/85 px-4 py-4 shadow-sm dark:border-white/10 dark:bg-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400 dark:text-slate-500">
                Response mode
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                Guided triage
              </p>
            </div>
            <div className="rounded-[1.4rem] border border-slate-200/80 bg-white/85 px-4 py-4 shadow-sm dark:border-white/10 dark:bg-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400 dark:text-slate-500">
                Suggested prompts
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                {quickQuestions.length} quick actions
              </p>
            </div>
            <div className="rounded-[1.4rem] border border-slate-200/80 bg-white/85 px-4 py-4 shadow-sm dark:border-white/10 dark:bg-white/5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-400 dark:text-slate-500">
                Interface feel
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                SaaS-grade polish
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_23rem] 2xl:grid-cols-[minmax(0,1fr)_24rem]">
        <ChatBox
          messages={messages}
          inputValue={inputValue}
          isTyping={isTyping}
          quickQuestions={quickQuestions}
          onInputChange={setInputValue}
          onQuickQuestion={handleSend}
          onSend={handleSend}
        />

        <div className="space-y-4 xl:sticky xl:top-28 xl:self-start">
          <section className="rounded-[1.85rem] border border-white/70 bg-white/78 p-5 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/74">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-600 dark:text-emerald-300">
              Care snapshot
            </p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
              Stay on track
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
              High-trust cards with calmer spacing and clearer scanning.
            </p>

            <div className="mt-5 space-y-3">
              {careSnapshotCards.map((card) => (
                <article
                  key={card.title}
                  className="group rounded-[1.5rem] border border-slate-200/80 bg-slate-50/90 p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:hover:border-emerald-500/20"
                >
                  <div className="inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:border-emerald-500/10 dark:bg-emerald-500/10 dark:text-emerald-300">
                    {card.badge}
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-950 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {card.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[1.85rem] border border-white/70 bg-white/78 p-5 shadow-[0_24px_80px_-44px_rgba(15,23,42,0.44)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/74">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-600 dark:text-sky-300">
              Nearby support
            </p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
              Hospitals
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-500 dark:text-slate-400">
              Keep the surrounding details aligned and supportive, not visually noisy.
            </p>

            <div className="mt-5 space-y-3">
              {hospitalSupportCards.map((card) => (
                <article
                  key={card.title}
                  className="group rounded-[1.5rem] border border-slate-200/80 bg-slate-50/90 p-4 transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-sm dark:border-white/10 dark:bg-white/5 dark:hover:border-sky-500/20"
                >
                  <div className="inline-flex rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-700 dark:border-sky-500/10 dark:bg-sky-500/10 dark:text-sky-300">
                    {card.badge}
                  </div>
                  <h3 className="mt-4 text-base font-semibold tracking-tight text-slate-950 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    {card.detail}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-[1.85rem] border border-amber-200/70 bg-amber-50/90 p-5 shadow-[0_20px_54px_-34px_rgba(245,158,11,0.35)] backdrop-blur-xl dark:border-amber-500/10 dark:bg-amber-500/10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-700 dark:text-amber-300">
              Important note
            </p>
            <p className="mt-3 text-sm leading-7 text-amber-800/90 dark:text-amber-100/90">
              MediBot AI offers general guidance only and should not replace a licensed medical professional for diagnosis or emergency care.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default ChatPage;
