"use client";

import { FormEvent, useMemo, useState } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const STARTER_PROMPTS = [
  "Why is Ricardo a fit for Forward Deployed Engineering?",
  "Summarize Ricardo's career journey in 4 bullets.",
  "Which agentic AI frameworks does Ricardo work with?",
];

export function DigitalTwinChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi, I am Ricardo's digital twin. Ask me about his career path, skills, or move into Forward Deployed Engineering.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const historyForApi = useMemo(
    () => messages.filter((m) => m.role === "user" || m.role === "assistant"),
    [messages],
  );

  async function sendMessage(message: string) {
    const trimmed = message.trim();
    if (!trimmed || isLoading) {
      return;
    }

    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/digital-twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi.slice(-8),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string; details?: string };

      if (!res.ok || !data.reply) {
        const details = data.details ? ` ${data.details}` : "";
        throw new Error((data.error || "Unable to get response.") + details);
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply as string }]);
    } catch (err) {
      const messageText = err instanceof Error ? err.message : "Unexpected client error.";
      setError(messageText);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I could not answer right now. Please try again in a few seconds.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <section className="mt-10 glass-edge rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold text-white">Digital Twin Chat</h2>
        <span className="rounded-full border border-cyan-300/35 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-cyan-200">
          OpenRouter
        </span>
      </div>

      <p className="mt-3 max-w-3xl text-slate-300">
        Ask career-related questions and get answers from an AI profile twin
        powered by <span className="text-cyan-200">nvidia/nemotron-3.5-lightning:free</span>.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {STARTER_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => void sendMessage(prompt)}
            disabled={isLoading}
            className="rounded-full border border-white/20 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-100 disabled:cursor-not-allowed disabled:opacity-55"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="mt-5 h-[24rem] space-y-3 overflow-y-auto rounded-xl border border-white/10 bg-slate-900/65 p-4">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              message.role === "user"
                ? "ml-auto bg-cyan-300 text-slate-900"
                : "bg-slate-800 text-slate-200"
            }`}
          >
            {message.content}
          </div>
        ))}
        {isLoading ? (
          <div className="inline-flex rounded-2xl bg-slate-800 px-4 py-3 text-sm text-slate-300">
            Thinking...
          </div>
        ) : null}
      </div>

      <form onSubmit={handleSubmit} className="mt-4">
        <div className="flex gap-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Ricardo's experience, skills, or AI journey..."
            className="w-full rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-cyan-300 focus:outline-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </form>

      {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}
    </section>
  );
}
