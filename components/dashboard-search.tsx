"use client";

import { useRouter } from "next/navigation";
import { ChatComposer } from "./chat-composer";

export function DashboardSearch() {
  const router = useRouter();

  const handleSend = (message: string) => {
    router.push(`/chat?message=${encodeURIComponent(message)}`);
  };

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <ChatComposer onSend={handleSend} minRows={3} />
      <p className="mt-2 hidden text-center text-xs text-slate-400 sm:block">
        Press Enter to send · Shift+Enter for new line
      </p>
    </div>
  );
}
