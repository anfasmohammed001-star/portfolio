'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CHAT_FAQ, PERSONAL } from '@/data/portfolio';

interface Message {
  id: string;
  from: 'user' | 'bot';
  text: string;
}

const GREET = "Hi, I'm Anfas's AI portfolio assistant. Ask me about skills, projects, experience, or education.";

const SUGGESTIONS = [
  { label: 'Skills', query: 'What skills do you have?' },
  { label: 'Projects', query: 'Tell me about WBSP project' },
  { label: 'Experience', query: 'What is your work experience?' },
  { label: 'Education', query: 'Where did you study?' },
];

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const faq of CHAT_FAQ) {
    if (faq.keywords.some((keyword) => lower.includes(keyword))) return faq.answer;
  }
  return `Great question. For details, reach Mohammed directly at ${PERSONAL.email}.`;
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: '0', from: 'bot', text: GREET }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((current) => [...current, { id: Date.now().toString(), from: 'user', text: trimmed }]);
    setInput('');
    setTyping(true);

    window.setTimeout(() => {
      setMessages((current) => [...current, { id: `${Date.now()}-bot`, from: 'bot', text: getBotResponse(trimmed) }]);
      setTyping(false);
    }, 650);
  }

  return (
    <>
      <motion.button
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white text-black shadow-2xl shadow-black/40"
        onClick={() => setOpen((value) => !value)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Toggle AI chat"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.96 }}
            transition={{ duration: 0.28 }}
            className="fixed bottom-24 right-4 z-50 w-[calc(100vw-32px)] max-w-[390px] overflow-hidden rounded-lg border border-white/10 bg-[#07080c]/95 shadow-2xl shadow-black/70 backdrop-blur-2xl sm:right-6"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/6 text-sky-200">
                <Bot size={17} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-white">Anfas AI Assistant</p>
                  <Sparkles size={12} className="text-sky-200" />
                </div>
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-white/38">Portfolio guide</p>
              </div>
            </div>

            <div className="flex h-72 flex-col gap-3 overflow-y-auto p-4">
              {messages.map((message) => {
                const isBot = message.from === 'bot';
                return (
                  <div key={message.id} className={`flex max-w-[86%] gap-2 ${isBot ? 'self-start' : 'self-end'}`}>
                    {isBot && (
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-200/10 text-sky-200">
                        <Bot size={11} />
                      </span>
                    )}
                    <div className={`rounded-md px-3.5 py-2.5 text-sm leading-6 ${isBot ? 'bg-white/6 text-white/76' : 'bg-white text-black'}`}>
                      {message.text}
                    </div>
                  </div>
                );
              })}

              {typing && (
                <div className="flex items-center gap-2 self-start rounded-md bg-white/6 px-3 py-2 text-white/52">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-200" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-200 [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-200 [animation-delay:240ms]" />
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-3">
              {SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion.label}
                  type="button"
                  onClick={() => handleSend(suggestion.query)}
                  className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.1em] text-white/54 hover:text-white"
                >
                  {suggestion.label}
                </button>
              ))}
            </div>

            <div className="flex gap-2 border-t border-white/10 p-3">
              <input
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && handleSend(input)}
                placeholder="Ask about Anfas..."
                className="min-w-0 flex-1 rounded-md border border-white/10 bg-white/[0.045] px-3 py-2 text-sm text-white outline-none placeholder:text-white/28 focus:border-sky-200/50"
              />
              <button
                type="button"
                onClick={() => handleSend(input)}
                disabled={!input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-black disabled:opacity-30"
                aria-label="Send message"
              >
                <Send size={15} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
