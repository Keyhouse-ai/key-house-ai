import type { ReactNode } from "react";
import { DashboardSearch } from "@/components/dashboard-search";
import { Logo } from "@/components/logo";

const cards = [
  {
    title: "Customer Strategy",
    description: "Build a complete strategy for any customer.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
  },
  {
    title: "Projects",
    description: "Browse all Key House projects.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75M8.25 21.75h12a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25h-12a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25zM3.75 6.75h16.5M3.75 12h16.5"
        />
      </svg>
    ),
  },
  {
    title: "Knowledge Base",
    description: "Search SOPs, FAQs and Builder information.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
        />
      </svg>
    ),
  },
  {
    title: "Objection Handler",
    description: "Handle customer objections confidently.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
        />
      </svg>
    ),
  },
] as const;

function DashboardCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: ReactNode;
}) {
  return (
    <button
      type="button"
      className="group flex min-h-[180px] w-full flex-col rounded-2xl border border-slate-200/90 bg-white p-7 text-left shadow-card transition-all duration-200 hover:border-emerald-200 hover:bg-emerald-muted/30 hover:shadow-card-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:min-h-[200px] sm:p-8"
    >
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-muted text-emerald-brand ring-1 ring-emerald-100/80 transition-colors group-hover:bg-emerald-100 group-hover:text-emerald-700">
        {icon}
      </span>
      <h3 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
        {title}
      </h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-500 sm:text-[15px]">
        {description}
      </p>
    </button>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f7f5]">
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-[#f7f7f5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center px-5 py-4 sm:px-8">
          <Logo />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14 md:pt-16">
        <section className="mx-auto max-w-3xl">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl md:text-[2rem]">
            Good Evening, Ismail 👋
          </h1>
          <p className="mt-2 text-lg text-slate-500 sm:mt-3 sm:text-xl">
            How can I help you today?
          </p>

          <div className="mt-8 sm:mt-10">
            <DashboardSearch />
          </div>
        </section>

        <section className="mt-10 sm:mt-14">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
            {cards.map((card) => (
              <DashboardCard key={card.title} {...card} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
