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
    color: "text-white",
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
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Navbar */}
      <header className="border-b border-zinc-800">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 font-bold text-emerald-400">
              P
            </div>

            <span className="text-xl font-bold tracking-tight">Pulse</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden text-sm text-zinc-400 sm:block">
              Dashboard
            </span>

            <button
              type="button"
              className="cursor-pointer rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 transition hover:bg-zinc-800"
            >
              Log out
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        {/* Page Heading */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Overview</h1>

            <p className="mt-2 text-sm text-zinc-400">
              Monitor your websites and their performance.
            </p>
          </div>

          <button
            type="button"
            className="cursor-pointer rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
          >
            + Add monitor
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-5"
            >
              <p className="text-sm text-zinc-400">{stat.label}</p>

              <p className={`mt-3 text-3xl font-bold ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Monitors */}
        <section className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          {/* Section Header */}
          <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-5">
            <h2 className="text-lg font-semibold">Your monitors</h2>

            <span className="text-xs text-zinc-400">Last 24 hours</span>
          </div>

          {/* Monitor List */}
          <div className="divide-y divide-zinc-800">
            {monitors.map((monitor) => (
              <div
                key={monitor.id}
                className="space-y-5 p-6 transition hover:bg-zinc-800/30"
              >
                {/* Monitor Information */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-4">
                    {/* Website Icon */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800 font-semibold text-zinc-300">
                      {monitor.name.charAt(0)}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-semibold">{monitor.name}</h3>

                      <p className="truncate text-sm text-zinc-500">
                        {monitor.url}
                      </p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div
                    className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
                      monitor.isUp
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        monitor.isUp ? "bg-emerald-400" : "bg-red-400"
                      }`}
                    />

                    {monitor.isUp ? "Operational" : "Down"}
                  </div>
                </div>

                {/* Uptime History */}
                <div className="flex gap-1">
                  {Array.from({ length: 24 }, (_, index) => (
                    <div
                      key={index}
                      title={`Hour ${index + 1}: ${
                        monitor.failedChecks.includes(index)
                          ? "Downtime detected"
                          : "Operational"
                      }`}
                      className={`h-7 flex-1 rounded-sm transition hover:opacity-70 ${
                        monitor.failedChecks.includes(index)
                          ? "bg-red-500"
                          : "bg-emerald-500"
                      }`}
                    />
                  ))}
                </div>

                {/* Monitor Statistics */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div className="flex flex-wrap gap-x-6 gap-y-2">
                    <div>
                      <span className="text-zinc-500">Uptime </span>
                      <span className="font-medium text-zinc-200">
                        {monitor.uptime}%
                      </span>
                    </div>

                    <div>
                      <span className="text-zinc-500">Response </span>
                      <span className="font-medium text-zinc-200">
                        {monitor.responseTime !== null
                          ? `${monitor.responseTime} ms`
                          : "—"}
                      </span>
                    </div>

                    <div className="hidden sm:block">
                      <span className="text-zinc-500">Interval </span>
                      <span className="font-medium text-zinc-200">
                        {monitor.interval}s
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="cursor-pointer text-xs font-medium text-zinc-400 transition hover:text-white"
                  >
                    View details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* History Legend */}
        <div className="flex justify-end gap-5 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
            Operational
          </div>

          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
            Downtime
          </div>
        </div>
      </main>
    </div>
  );
}
