import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, BookOpen, Bot, RotateCcw, Send, Trash2, User } from 'lucide-react';
import { erpKnowledgeEntries, type ErpKnowledgeEntry } from '../../../data/aiDemos';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  steps?: string[];
  sources?: { title: string; section: string; type: string }[];
  relatedIds?: string[];
  isFallback?: boolean;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Welcome to the ERP AI Knowledge Assistant demonstration. Choose one of the suggested sample questions below or type a matching topic keyword. All responses come from predefined synthetic ERP knowledge—this chat is not connected to a live AI model.',
};

function matchKnowledgeEntry(query: string): ErpKnowledgeEntry | null {
  const clean = query.trim().toLowerCase();
  if (!clean) return null;

  let best: { entry: ErpKnowledgeEntry; score: number } | null = null;
  for (const entry of erpKnowledgeEntries) {
    let score = 0;
    if (clean === entry.question.toLowerCase() || clean === entry.topic.toLowerCase()) {
      score += 10;
    }
    for (const kw of entry.keywords) {
      if (clean.includes(kw)) score += 2;
    }
    if (clean.includes(entry.topic.toLowerCase())) score += 3;
    if (score > 0 && (!best || score > best.score)) {
      best = { entry, score };
    }
  }
  return best ? best.entry : null;
}

export function DemoErpKnowledge() {
  const reduceMotion = useReducedMotion();
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const timerRef = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const replyWithEntry = (userText: string, matched: ErpKnowledgeEntry | null) => {
    const uid = `${Date.now()}`;
    setMessages((prev) => [...prev, { id: `u-${uid}`, role: 'user', text: userText }]);

    const appendReply = () => {
      if (matched) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${uid}`,
            role: 'assistant',
            text: matched.answer,
            steps: matched.steps,
            sources: matched.sources,
            relatedIds: matched.relatedIds,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${uid}`,
            role: 'assistant',
            text: 'This interactive simulation only supports predefined sample ERP topics (Packing Request, Production Efficiency Report, Applied Timing, Quality Control, Re-check and Rework, or General ERP navigation). It is not connected to a live AI model, so please pick one of the suggested questions below.',
            relatedIds: ['packing-request', 'qc-overview', 'recheck-rework'],
            isFallback: true,
          },
        ]);
      }
      setIsTyping(false);
    };

    if (reduceMotion) {
      appendReply();
      return;
    }
    setIsTyping(true);
    timerRef.current = window.setTimeout(appendReply, 420);
  };

  const handleSelectEntry = (entry: ErpKnowledgeEntry) => {
    if (isTyping) return;
    replyWithEntry(entry.question, entry);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    const text = input.trim();
    setInput('');
    replyWithEntry(text, matchKnowledgeEntry(text));
  };

  const handleClear = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setIsTyping(false);
    setMessages([]);
  };

  const handleReset = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setIsTyping(false);
    setInput('');
    setMessages([WELCOME_MESSAGE]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-pillar-ai font-semibold">
            Demo 03 · Predefined Synthetic Knowledge Chat
          </p>
          <h3 className="text-title-lg font-bold text-ink mt-0.5">
            ERP AI Knowledge Assistant
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted mt-1">
            Demonstration interface using generic, non-confidential sample ERP knowledge. Not connected to a live AI model or internal company records.
          </p>
        </div>

        <Link
          to="/projects/erp-ai-knowledge-assistant"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-pillar-ai hover:opacity-80 shrink-0"
        >
          <span>View ERP Knowledge Assistant Case Study</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Main Chat Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Suggested Questions Sidebar */}
        <div className="lg:col-span-4 rounded-2xl border border-border-subtle bg-surface p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-border-subtle">
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold">
              Suggested Sample Questions
            </span>
          </div>
          <div className="space-y-2">
            {erpKnowledgeEntries.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => handleSelectEntry(entry)}
                disabled={isTyping}
                className="w-full rounded-xl border border-border-subtle bg-surface-muted/55 hover:border-pillar-ai hover:bg-pillar-ai/8 disabled:opacity-50 p-3 text-left transition-colors cursor-pointer"
              >
                <p className="font-mono text-[10px] uppercase tracking-wider text-pillar-ai font-semibold">
                  {entry.topic}
                </p>
                <p className="text-xs font-medium text-ink mt-0.5 leading-snug">
                  {entry.question}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Chat History & Composer */}
        <div className="lg:col-span-8 rounded-2xl border border-border-subtle bg-surface flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-border-subtle bg-surface-muted/60 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-ink inline-flex items-center gap-2">
              <Bot className="w-4 h-4 text-pillar-ai" aria-hidden="true" />
              <span>ERP Assistant (Simulation)</span>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleClear}
                className="min-h-[30px] px-2.5 rounded-lg border border-border-subtle bg-surface hover:bg-surface-hover text-[11px] font-medium text-ink-muted hover:text-ink inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Trash2 className="w-3 h-3" aria-hidden="true" />
                <span>Clear</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[30px] px-2.5 rounded-lg border border-border-subtle bg-surface hover:bg-surface-hover text-[11px] font-medium text-ink-muted hover:text-ink inline-flex items-center gap-1 cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div
            ref={listRef}
            className="p-4 sm:p-5 space-y-4 min-h-[320px] max-h-[460px] overflow-y-auto"
            aria-live="polite"
          >
            {messages.length === 0 && (
              <p className="text-center text-xs text-ink-muted py-12">
                Conversation cleared. Select a suggested sample question or ask about a supported ERP topic.
              </p>
            )}

            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-lg bg-pillar-ai/14 text-pillar-ai flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}

                  <div
                    className={`max-w-[88%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed space-y-3 ${
                      isUser
                        ? 'bg-primary text-on-primary'
                        : msg.isFallback
                          ? 'border border-warning/40 bg-warning/10 text-ink'
                          : 'border border-border-subtle bg-surface-muted/65 text-ink'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.steps && msg.steps.length > 0 && (
                      <ol className="space-y-1.5 pl-4 list-decimal text-ink-secondary">
                        {msg.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    )}

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="pt-2.5 border-t border-border-subtle space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted font-semibold inline-flex items-center gap-1">
                          <BookOpen className="w-3 h-3" aria-hidden="true" />
                          <span>Illustrative Knowledge Sources</span>
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {msg.sources.map((src) => (
                            <div
                              key={src.title}
                              className="rounded-lg border border-border-subtle bg-surface px-3 py-2 text-[11px]"
                            >
                              <p className="font-semibold text-ink">{src.title}</p>
                              <p className="text-ink-muted mt-0.5">{src.section}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {msg.relatedIds && msg.relatedIds.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.relatedIds.map((rid) => {
                          const rel = erpKnowledgeEntries.find((e) => e.id === rid);
                          if (!rel) return null;
                          return (
                            <button
                              key={rid}
                              type="button"
                              onClick={() => handleSelectEntry(rel)}
                              className="px-2.5 py-1 rounded-lg border border-border-subtle bg-surface hover:border-pillar-ai text-[11px] font-medium text-ink cursor-pointer transition-colors"
                            >
                              Ask: {rel.topic}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {isUser && (
                    <div className="w-7 h-7 rounded-lg bg-primary/15 text-primary-ink flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-pillar-ai/14 text-pillar-ai flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface-muted/65 px-3.5 py-2 font-mono text-[11px] text-ink-muted">
                  Looking up synthetic reference...
                </div>
              </div>
            )}
          </div>

          {/* Input Composer */}
          <form onSubmit={handleSubmit} className="p-3.5 border-t border-border-subtle bg-surface-muted/40 flex items-center gap-2">
            <label htmlFor="erp-chat-input" className="sr-only">
              Ask about a supported synthetic ERP topic
            </label>
            <input
              id="erp-chat-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Try: 'Packing Request', 'Applied Timing', or 'Rework'..."
              className="flex-1 min-h-[40px] px-3.5 rounded-xl border border-border-subtle bg-surface text-xs sm:text-sm text-ink placeholder:text-ink-faint focus:border-pillar-ai focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="min-h-[40px] px-4 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-45 text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
