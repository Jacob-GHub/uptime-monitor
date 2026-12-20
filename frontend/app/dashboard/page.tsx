"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const monitors = [
  {
    id: 1,
    name: "Google",
    url: "https://google.com",
    isUp: true,
    uptime: 100,
    responseTime: 122,
    interval: 60,
    failedChecks: [],
  },
  {
    id: 2,
    name: "GitHub",
    url: "https://github.com",
    isUp: true,
    uptime: 99.9,
    responseTime: 186,
    interval: 60,
    failedChecks: [5],
  },
  {
    id: 3,
    name: "Personal portfolio",
    url: "https://portfolio.example.com",
    isUp: true,
    uptime: 100,
    responseTime: 242,
    interval: 120,
    failedChecks: [],
  },
  {
    id: 4,
    name: "Production API",
    url: "https://api.example.com",
    isUp: false,
    uptime: 97.7,
    responseTime: null,
    interval: 60,
    failedChecks: [17, 22, 23],
  },
];

const stats = [
  {
    label: "Total monitors",
    value: "4",
    color: "text-black",
  },
  {
    label: "Operational",
    value: "3",
    color: "text-emerald-400",
  },
  {
    label: "Down",
    value: "1",
    color: "text-red-400",
  },
  {
    label: "Avg. response time",
    value: "183 ms",
    color: "text-blue-400",
  },
];

export default function Dashboard() {
  const router = useRouter();

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/users/me`,
          {
            credentials: "include",
            cache: "no-store",
          },
        );

        if (response.status === 401) {
          router.replace("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to verify authentication");
        }

        const data = await response.json();
        setUser(data);
      } catch {
        setError("Unable to connect to the server");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-950 text-white">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-zinc-800 border-t-emerald-400" />

        <p className="text-sm text-zinc-400">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950 px-4">
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-6 text-red-400">
          {error}
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Main Content */}
      <main className="mx-auto max-w-6xl space-y-8 px-6 py-12">
        {/* Page Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-semibold leading-tight tracking-tight">
              Overview
            </h1>
            <p className="mt-1.5 text-[15px] text-stone-500">
              Monitor your websites and their performance.
            </p>
          </div>

          <button
            type="button"
            className="flex cursor-pointer items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 active:scale-[0.98]"
          >
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.25}
              strokeLinecap="round"
              className="h-4 w-4"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            Add monitor
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-stone-200/70"
            >
              <p className="text-[13px] font-medium text-stone-500">
                {stat.label}
              </p>
              <p
                className={`mt-3 font-mono text-[28px] font-semibold leading-none tabular-nums tracking-tight ${stat.color}`}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Monitors */}
        <section className="overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-stone-200/70">
          {/* Section Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-6 py-4">
            <div className="flex items-center gap-2">
              <h2 className="text-[15px] font-semibold">Monitors</h2>
              <span className="rounded-md bg-stone-100 px-1.5 py-0.5 font-mono text-xs tabular-nums text-stone-500">
                {monitors.length}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-stone-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-[2px] bg-emerald-500" />
                Up
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-[2px] bg-rose-500" />
                Down
              </span>
              <span className="hidden text-stone-300 sm:block">·</span>
              <span className="hidden sm:block">Last 24 hours</span>
            </div>
          </div>

          {/* Monitor List */}
          <div className="divide-y divide-stone-100">
            {monitors.map((monitor) => (
              <div
                key={monitor.id}
                className="group grid gap-4 px-6 py-5 transition hover:bg-stone-50/70 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] lg:items-center lg:gap-10"
              >
                {/* Monitor Information */}
                <div className="flex min-w-0 items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-sm font-semibold text-stone-600">
                      {monitor.name.charAt(0)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-medium">
                        {monitor.name}
                      </h3>
                      <p className="truncate text-[13px] text-stone-500">
                        {monitor.url}
                      </p>
                    </div>
                  </div>

                  {/* Status pill */}
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${
                      monitor.isUp
                        ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                        : "bg-rose-50 text-rose-700 ring-rose-600/20"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        monitor.isUp ? "bg-emerald-500" : "bg-rose-500"
                      }`}
                    />
                    {monitor.isUp ? "Operational" : "Down"}
                  </span>
                </div>

                {/* Uptime History */}
                <div className="flex h-8 gap-[3px]">
                  {Array.from({ length: 24 }, (_, index) => {
                    const failed = monitor.failedChecks.includes(index);
                    return (
                      <div
                        key={index}
                        title={`Hour ${index + 1}: ${
                          failed ? "Downtime detected" : "Operational"
                        }`}
                        className={`flex-1 rounded-[3px] transition hover:opacity-70 ${
                          failed ? "bg-rose-500" : "bg-emerald-500"
                        }`}
                      />
                    );
                  })}
                </div>

                {/* Monitor Statistics */}
                <div className="flex items-center justify-between gap-6 lg:justify-end">
                  <dl className="flex gap-6">
                    <div>
                      <dt className="text-xs text-stone-500">Uptime</dt>
                      <dd className="mt-0.5 font-mono text-sm tabular-nums">
                        {monitor.uptime}%
                      </dd>
                    </div>

                    <div>
                      <dt className="text-xs text-stone-500">Response</dt>
                      <dd className="mt-0.5 font-mono text-sm tabular-nums">
                        {monitor.responseTime !== null
                          ? `${monitor.responseTime}ms`
                          : "—"}
                      </dd>
                    </div>

                    <div className="hidden sm:block">
                      <dt className="text-xs text-stone-500">Interval</dt>
                      <dd className="mt-0.5 font-mono text-sm tabular-nums">
                        {monitor.interval}s
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    aria-label={`View details for ${monitor.name}`}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-stone-400 transition hover:bg-stone-100 hover:text-stone-900"
                  >
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <path d="m9 6 6 6-6 6" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
