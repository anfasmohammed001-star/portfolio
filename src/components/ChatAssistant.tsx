'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { CHAT_FAQ, PERSONAL } from '@/data/portfolio';

interface Message {
  id: string;
  from: 'user' | 'bot';
  text: string;
}

const GREET = `Hi there! 👋 I'm Anfas's AI assistant. Ask me anything about his skills, projects, education, or how to get in touch!`;

function getBotResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const faq of CHAT_FAQ) {
    if (faq.keywords.some((kw) => lower.includes(kw))) {
      return faq.answer;
    }
  }
  return `Great question! For detailed info, feel free to reach out directly at ${PERSONAL.email}. I'd love to connect! 🚀`;
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', from: 'bot', text: GREET },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  function send() {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg: Message = { id: Date.now().toString(), from: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        from: 'bot',
        text: getBotResponse(trimmed),
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
    }, 800);
  }

  return (
    <>
      {/* Floating button */}
      <motion.button
        id="chat-toggle-btn"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-sky-500 to-violet-600 text-white shadow-lg shadow-sky-500/40 flex items-center justify-center"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle AI chat"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-sky-500/20"
            style={{ background: 'rgba(18, 24, 38, 0.95)', backdropFilter: 'blur(20px)' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-gradient-to-r from-sky-900/50 to-violet-900/50">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-violet-600 flex items-center justify-center shrink-0">
                <Bot size={18} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Anfas AI Assistant</p>
                <p className="text-xs text-sky-400">Always online ✨</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex flex-col gap-3 p-4 h-72 overflow-y-auto">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.from === 'bot'
                      ? 'self-start bg-white/10 text-gray-100 rounded-tl-sm'
                      : 'self-end bg-gradient-to-r from-sky-600 to-violet-600 text-white rounded-tr-sm'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {typing && (
                <div className="self-start bg-white/10 text-gray-300 px-4 py-2.5 rounded-2xl rounded-tl-sm text-sm">
                  <span className="animate-pulse">typing...</span>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex gap-2 p-3 border-t border-white/10">
              <input
                id="chat-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Ask about my skills..."
                className="flex-1 bg-white/5 text-white text-sm rounded-xl px-3 py-2 outline-none border border-white/10 focus:border-sky-500/60 placeholder:text-gray-500 transition"
              />
              <button
                id="chat-send-btn"
                onClick={send}
                disabled={!input.trim()}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-violet-600 text-white flex items-center justify-center disabled:opacity-40 shrink-0 transition hover:scale-105"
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
