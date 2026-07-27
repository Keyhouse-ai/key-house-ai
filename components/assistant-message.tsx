import type { MockResponse } from "@/lib/mock-responses";

export function AssistantMessage({ response }: { response: MockResponse }) {
  if (response.kind === "text") {
    return (
      <p className="text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {response.content}
      </p>
    );
  }

  return (
    <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 sm:text-base">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Title
        </p>
        <p className="mt-1 font-semibold text-slate-900">{response.title}</p>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Meaning
        </p>
        <p className="mt-1">{response.meaning}</p>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Discovery Questions
        </p>
        <ul className="mt-2 list-none space-y-2">
          {response.discoveryQuestions.map((q) => (
            <li key={q} className="flex gap-2">
              <span className="text-emerald-600" aria-hidden>
                •
              </span>
              <span>{q}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-emerald-100 bg-emerald-muted/50 px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
          Recommended Action
        </p>
        <p className="mt-1 font-medium text-slate-900">
          {response.recommendedAction}
        </p>
      </div>
    </div>
  );
}
