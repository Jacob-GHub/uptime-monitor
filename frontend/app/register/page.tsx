"use client";
import { useState } from "react";
import Link from "next/link";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(Boolean);

  const handleSubmit = async (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          email: email,
          password: password,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || "account creation failed");
      }
      const data = await response.json();
      console.log("created user", data);
    } catch (error) {
      console.log("errror creating user", error);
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
              Create your account
            </h1>
            <p className="mt-2 text-[15px] text-stone-500">
              Start monitoring your websites today.
            </p>

            {/* Registration form */}
            <form className="mt-10 flex flex-col gap-5" onSubmit={handleSubmit}>
              {/* Username */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="username"
                  className="text-sm font-medium text-stone-700"
                >
                  Username
                </label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  placeholder="jdoe"
                  className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-sm outline-none ring-1 ring-inset ring-stone-200 transition placeholder:text-stone-400 hover:ring-stone-300 focus:ring-2 focus:ring-stone-900"
                  onChange={(e) => {
                    setUsername(e.target.value);
                  }}
                />
              </div>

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
                  autoComplete="new-password"
                  placeholder="••••••••"
                  className="w-full rounded-lg bg-white px-3.5 py-2.5 text-sm text-stone-900 shadow-sm outline-none ring-1 ring-inset ring-stone-200 transition placeholder:text-stone-400 hover:ring-stone-300 focus:ring-2 focus:ring-stone-900"
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-lg bg-stone-900 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-stone-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 active:scale-[0.99]"
              >
                Create account
              </button>
            </form>

            <p className="mt-8 text-sm text-stone-500">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-stone-900 underline decoration-stone-300 underline-offset-4 transition hover:decoration-stone-900"
              >
                Log in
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
          {/* Stacked preview rows */}
          <div className="divide-y divide-stone-100 rounded-2xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_40px_-12px_rgba(0,0,0,0.15)] ring-1 ring-stone-200/70">
            {[
              { name: "example.com", ms: "112ms", down: false },
              { name: "api.example.com", ms: "84ms", down: false },
              { name: "shop.example.com", ms: "—", down: true },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between px-5 py-4"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      row.down ? "bg-rose-500" : "bg-emerald-500"
                    }`}
                  />
                  <span className="text-sm font-medium">{row.name}</span>
                </div>
                <span className="font-mono text-xs text-stone-400">
                  {row.ms}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-10 text-2xl font-semibold leading-snug tracking-tight text-stone-900">
            Set up your first monitor in under a minute.
          </p>
          <p className="mt-3 text-[15px] text-stone-500">
            Add a URL, pick an interval, and Pulse handles the rest.
          </p>
        </div>
      </div>
    </div>
  );
}
