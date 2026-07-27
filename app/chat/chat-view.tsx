"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AssistantMessage } from "@/components/assistant-message";
import { ChatComposer } from "@/components/chat-composer";
import { Logo } from "@/components/logo";
import { getMockResponse, type MockResponse } from "@/lib/mock-responses";

type Turn = {
  id: string;
  question: string;
  response: MockResponse;
};

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function createTurn(question: string): Turn {
  return {
    id: newId(),
    question,
    response: getMockResponse(question),
  };
}

type ChatViewProps = {
  initialMessage?: string;
};

export function ChatView({ initialMessage }: ChatViewProps) {
  const router = useRouter();
  const [turns, setTurns] = useState<Turn[]>(() =>
    initialMessage ? [createTurn(initialMessage)] : [],
  );
  const urlCleaned = useRef(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMessage && !urlCleaned.current) {
      urlCleaned.current = true;
      router.replace("/chat", { scroll: false });
    }
  }, [initialMessage, router]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [turns]);

  const handleSend = useCallback((message: string) => {
    setTurns((prev) => [...prev, createTurn(message)]);
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-[#f7f7f5]">
      <header className="sticky top-0 z-20 shrink-0 border-b border-slate-200/70 bg-[#f7f7f5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3 sm:px-6 sm:py-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-white hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back
          </Link>
          <div className="flex flex-1 justify-center sm:justify-start sm:pl-2">
            <Logo />
          </div>
          <div className="w-[52px] sm:hidden" aria-hidden />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 sm:py-8">
        <div className="mx-auto max-w-3xl space-y-8">
          {turns.length === 0 && (
            <p className="text-center text-sm text-slate-500">
              Ask a question below to start the conversation.
            </p>
          )}

          {turns.map((turn) => (
            <article
              key={turn.id}
              className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card"
            >
              <section className="border-b border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  User Question
                </h2>
                <p className="mt-2 text-base font-medium text-slate-900 sm:text-[17px]">
                  {turn.question}
                </p>
              </section>
              <section className="border-t border-slate-100 bg-slate-50/40 px-5 py-4 sm:px-6 sm:py-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600 text-xs font-bold text-white">
                    K
                  </span>
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    AI Answer
                  </h2>
                </div>
                <AssistantMessage response={turn.response} />
              </section>
            </article>
          ))}
          <div ref={bottomRef} className="h-1" aria-hidden />
        </div>
      </div>

      <footer className="sticky bottom-0 z-20 shrink-0 border-t border-slate-200/70 bg-[#f7f7f5]/95 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5">
        <div className="mx-auto max-w-3xl">
          <ChatComposer onSend={handleSend} autoFocus={turns.length === 0} />
        </div>
      </footer>
    </div>
  );
}
