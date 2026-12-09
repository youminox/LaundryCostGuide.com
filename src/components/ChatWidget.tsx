"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const STORAGE_VISITOR_KEY = "lcg_chat_visitor_v1";
const STORAGE_SESSION_KEY = "lcg_chat_session_v1";
const STORAGE_MESSAGES_KEY = "lcg_chat_messages_v1";

const DEFAULT_WELCOME =
  "Hi! Ask me how to calculate your laundromat vs. portable washer payback, check sink faucet adapters, or pick the right compact washer and drying rack for your US apartment.";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState("anon");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>([
    "How fast does a $250 portable washer pay for itself?",
    "Will a portable washer fit my kitchen sink faucet?",
    "Best spin dryer + folding rack combo for a studio",
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      let vId = localStorage.getItem(STORAGE_VISITOR_KEY);
      if (!vId) {
        vId = `v_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
        localStorage.setItem(STORAGE_VISITOR_KEY, vId);
      }
      setVisitorId(vId);

      const savedSession = localStorage.getItem(STORAGE_SESSION_KEY);
      if (savedSession) setSessionId(savedSession);

      const savedMsgs = localStorage.getItem(STORAGE_MESSAGES_KEY);
      if (savedMsgs) {
        const parsed = JSON.parse(savedMsgs) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    const handler = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, handler);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handler);
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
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
          page_url: typeof window !== "undefined" ? window.location.href : "https://laundrycostguide.com/",
          message: trimmed,
        }),
      });
      const data = await res.json();
      if (data.session_id) {
        setSessionId(data.session_id);
        try {
          localStorage.setItem(STORAGE_SESSION_KEY, data.session_id);
        } catch {
          // ignore
        }
      }
      const reply =
        data.reply ||
        "I can help you compare laundromat costs against portable washers. Try our interactive calculator at /calculator/!";
      const updated = [
        ...nextMessages,
        { role: "assistant" as const, content: reply },
      ];
      setMessages(updated);
      if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
        setSuggestions(data.suggested_options);
      }
      try {
        localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(updated.slice(-20)));
      } catch {
        // ignore
      }
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment, or use our interactive calculator at /calculator/.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open Laundry Cost Advisor chat"
          className="flex cursor-pointer items-center gap-2.5 rounded-full bg-[#0c4a6e] px-5 py-3 text-sm font-semibold text-white shadow-xl transition-transform hover:scale-105 hover:bg-[#082f49]"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#2dd4bf]" />
          <span>Laundry Cost Advisor</span>
        </button>
      ) : (
        <div className="flex h-[480px] w-[350px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#dce4ec] bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0c4a6e] px-4 py-3 text-white">
            <div>
              <p className="text-sm font-bold">LaundryCostGuide Advisor</p>
              <p className="text-[11px] text-[#bae6fd]">US Apartment Washer &amp; Payback Help</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="cursor-pointer rounded-lg p-1 text-[#bae6fd] hover:bg-[#082f49] hover:text-white"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#f6f8fa] p-3.5 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#0c4a6e] text-white"
                    : "mr-auto border border-[#dce4ec] bg-white text-[#0f172a]"
                }`}
              >
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="mr-auto rounded-2xl border border-[#dce4ec] bg-white px-3.5 py-2 text-xs text-[#475569]">
                Calculating &amp; typing...
              </div>
            )}
            <div ref={endRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#ebf0f5] bg-white px-3 py-2">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => void sendMessage(s)}
                  className="cursor-pointer rounded-full border border-[#dce4ec] bg-[#f6f8fa] px-2.5 py-1 text-[11px] font-medium text-[#0c4a6e] hover:bg-[#ebf0f5]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#dce4ec] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about washers, hookups, or savings..."
              className="flex-1 rounded-xl border border-[#dce4ec] bg-[#f6f8fa] px-3 py-2 text-xs text-[#0f172a] focus:border-[#0d9488] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="cursor-pointer rounded-xl bg-[#0d9488] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0f766e] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
