"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "Hi! Tell me your office chair brand/model (or stem measurement), floor surface, and current wheel diameter, and I will match the exact replacement caster stem, floor-safe tread, and seat-height change.";

const INITIAL_SUGGESTIONS = [
  "How do I tell if my chair uses an 11 mm universal or 10 mm IKEA stem?",
  "How much higher will 3-inch rollerblade wheels raise my seat height?",
  "Best non-scratch casters for hardwood vs high-pile carpet?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("ccm-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("ccm_visitor_id");
      if (!vid) {
        vid = `ccm-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("ccm_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: typeof window !== "undefined" ? window.location.href : "https://chaircastermatch.com/",
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      if (Array.isArray(data?.suggested_options) && data.suggested_options.length > 0) {
        setSuggestions(data.suggested_options);
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            data?.error ||
            "Try the interactive Chair Caster Finder at the top of ChairCasterMatch.com for instant stem compatibility and seat-height delta math.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please retry in a moment or use the Chair Caster Finder at the top of the page.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 flex h-[470px] w-[min(370px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#cbd5e1] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#091926] px-4 py-3 text-white">
            <div>
              <div className="font-display text-sm font-extrabold">ChairCasterMatch AI</div>
              <div className="text-[11px] text-slate-300">
                Stem Fit · Floor Protection · Seat-Height Math
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div
            data-lenis-prevent
            className="flex-1 space-y-3 overflow-y-auto bg-[#f8fafc] p-3.5 text-xs leading-relaxed"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 whitespace-pre-wrap ${
                  m.role === "user"
                    ? "ml-auto bg-[#0284c7] text-white"
                    : "mr-auto border border-[#d6e2ee] bg-white text-[#0f172a]"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto rounded-2xl border border-[#d6e2ee] bg-white px-3.5 py-2 text-[#64748b]">
                Checking stem specs &amp; seat-height delta…
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e2e8f0] bg-white px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1 text-[10px] font-semibold text-[#0f172a] hover:border-[#0284c7] hover:text-[#0284c7]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-[#e2e8f0] bg-white p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about stem size, IKEA 10 mm, floor..."
              className="flex-1 rounded-xl border border-[#cbd5e1] px-3 py-2 text-xs text-[#091926] focus:border-[#0284c7] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#091926] px-3.5 py-2 text-xs font-bold text-white disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        data-magnetic
        className="flex items-center gap-2 rounded-full bg-[#091926] px-4 py-3 font-display text-xs font-extrabold text-white shadow-xl ring-2 ring-[#38bdf8]/40 transition hover:bg-[#0284c7]"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
        {open ? "Close Caster AI" : "Caster Fit Chat"}
      </button>
    </div>
  );
}
