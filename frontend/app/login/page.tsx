"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(Boolean);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/users/login`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        },
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          typeof errorData.detail === "string"
            ? errorData.detail
            : "Login failed",
        );
      }

      const data = await response.json();
      console.log("logged in", data);
      router.replace("/dashboard");
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-white text-stone-900 lg:grid-cols-2">
      {/* Left — form */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <div className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-[360px]">
            {/* Header */}
            <h1 className="text-[28px] font-semibold leading-tight tracking-tight">
              Welcome back
            </h1>
            <p className="mt-2 text-[15px] text-stone-500">
              Log in to check on your websites.
            </p>

            {/* Login form */}
            <form className="mt-10 flex flex-col gap-5" onSubmit={handleSubmit}>
              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-stone-700"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-sm outline-none ring-1 ring-inset ring-stone-200 transition placeholder:text-stone-400 hover:ring-stone-300 focus:ring-2 focus:ring-stone-900"
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-stone-700"
                >
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-sm outline-none ring-1 ring-inset ring-stone-200 transition placeholder:text-stone-400 hover:ring-stone-300 focus:ring-2 focus:ring-stone-900"
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                />
              </div>

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg bg-rose-50 px-3.5 py-3 text-sm text-rose-700 ring-1 ring-inset ring-rose-200"
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 h-4 w-4 shrink-0"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v4M12 16h.01" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 active:scale-[0.99]"
              >
                Log in
              </button>
            </form>

            <p className="mt-8 text-sm text-stone-500">
              New to Pulse?{" "}
              <Link
                href="/register"
                className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-900"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right — decorative panel (hidden on mobile) */}
      <div
        aria-hidden
        className="relative hidden overflow-hidden bg-stone-100 lg:flex lg:items-center lg:justify-center"
      >
        {/* Dot pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(rgb(168_162_158/0.35)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

        <div className="relative w-full max-w-md px-10">
          {/* Floating preview card */}
          <div className="rounded-2xl bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_40px_-12px_rgba(0,0,0,0.15)] ring-1 ring-stone-200/70">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-sm font-medium">example.com</span>
              </div>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                Operational
              </span>
            </div>

            <div className="mt-5 flex h-9 gap-[3px]">
              {Array.from({ length: 30 }, (_, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-[3px] ${
                    i === 19 ? "bg-rose-500" : "bg-emerald-500"
                  }`}
                />
              ))}
            </div>

            <div className="mt-3 flex justify-between font-mono text-[11px] text-stone-400">
              <span>30d ago</span>
              <span>today</span>
            </div>
          </div>

          <p className="mt-10 text-2xl font-semibold leading-snug tracking-tight text-stone-900">
            Know the moment your site goes down.
          </p>
          <p className="mt-3 text-[15px] text-stone-500">
            Uptime checks, response times and history in one place.
          </p>
        </div>
      </div>
    </div>
  );
}
