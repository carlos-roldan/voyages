"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Send, Sparkles, Bot, User } from "lucide-react";

interface Message {
  role: "assistant" | "user";
  content: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: "assistant",
    content:
      "Hi! I'm your Voyages AI planner. Tell me about your dream trip — where you'd like to go, your budget, or travel dates — and I'll find the perfect cruise for you.",
  },
];

const SUGGESTIONS = [
  "Best Caribbean cruises under $2,000",
  "Mediterranean 10-day itineraries",
  "Family-friendly cruise options",
  "Luxury Alaska expeditions",
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  async function handleSend() {
    const text = input.trim();
    if (!text || loading) return;

    const userMessage: Message = { role: "user", content: text };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    // Build API messages — skip any leading assistant turn (the greeting)
    const apiMessages = nextMessages
      .reduce<Message[]>((acc, msg) => {
        if (acc.length === 0 && msg.role === "assistant") return acc;
        return [...acc, msg];
      }, [])
      .map(({ role, content }) => ({ role, content }));

    // Append empty assistant message to stream into
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok || !res.body) throw new Error("Request failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          return [
            ...prev.slice(0, -1),
            { ...last, content: last.content + chunk },
          ];
        });
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
      }
    } catch {
      setMessages((prev) => [
        ...prev.slice(0, -1),
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="ai-assistant" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-1.5 text-sm font-medium text-sky-600">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by AI
          </div>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Meet Your Travel Planner
          </h2>
          <p className="mt-3 text-slate-500">
            Ask anything about cruises, destinations, or budgets.
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          {/* Chat window */}
          <div className="mb-4 flex h-80 flex-col gap-4 overflow-y-auto rounded-2xl border border-border bg-white p-4 shadow-sm">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 ${
                  msg.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    msg.role === "assistant"
                      ? "bg-sky-500 text-white"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "assistant"
                      ? "bg-slate-50 text-slate-700"
                      : "bg-sky-500 text-white"
                  }`}
                >
                  {msg.content || (
                    <span className="animate-pulse text-slate-400">…</span>
                  )}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Suggestions */}
          <div className="mb-3 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setInput(s)}
                disabled={loading}
                className="rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-medium text-sky-600 transition-colors hover:bg-sky-50 disabled:opacity-40"
              >
                {s}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="flex overflow-hidden rounded-xl border border-border bg-white shadow-sm">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about destinations, prices, dates…"
              disabled={loading}
              className="flex-1 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none disabled:opacity-50"
            />
            <Button
              onClick={handleSend}
              disabled={!input.trim() || loading}
              size="icon"
              className="m-1.5 bg-sky-500 text-white hover:bg-sky-600 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
