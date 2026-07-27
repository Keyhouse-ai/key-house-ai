import { Suspense } from "react";
import { ChatView } from "./chat-view";

type ChatPageProps = {
  searchParams: Promise<{ message?: string }>;
};

export default async function ChatPage({ searchParams }: ChatPageProps) {
  const { message } = await searchParams;
  const initialMessage = message?.trim() || undefined;

  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#f7f7f5] text-sm text-slate-500">
          Loading chat…
        </div>
      }
    >
      <ChatView initialMessage={initialMessage} />
    </Suspense>
  );
}
