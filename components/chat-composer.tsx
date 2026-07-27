"use client";

import { useCallback, useRef, useState } from "react";

type ChatComposerProps = {
  onSend: (message: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
  minRows?: number;
};

export function ChatComposer({
  onSend,
  placeholder = "Ask anything about projects, objections or customers...",
  autoFocus = false,
  minRows = 1,
}: ChatComposerProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const submit = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }, [onSend, value]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  };

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-2 shadow-search transition-shadow focus-within:border-emerald-200/80 focus-within:ring-4 focus-within:ring-emerald-500/10">
      <label htmlFor="chat-composer" className="sr-only">
        Message
      </label>
      <textarea
        ref={textareaRef}
        id="chat-composer"
        rows={minRows}
        value={value}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="block max-h-[200px] min-h-[44px] w-full resize-none rounded-2xl border-0 bg-transparent px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0 sm:px-5 sm:text-[17px]"
      />
      <div className="flex items-center justify-end gap-3 px-2 pb-1 pt-0 sm:px-3">
        <button
          type="button"
          onClick={submit}
          disabled={!value.trim()}
          aria-label="Send message"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white transition-colors hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 sm:h-9 sm:w-9"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
