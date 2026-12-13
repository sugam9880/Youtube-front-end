import { Play } from "lucide-react";

export default function AuthShell({ title, subtitle, children, footer, wide }) {
  return (
    <div className="grid min-h-screen bg-zinc-50 lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-[28rem] w-[28rem] rounded-full bg-fuchsia-400/30 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
            <Play size={18} className="fill-white" />
          </span>
          <span className="text-xl font-extrabold tracking-tight">Logo</span>
        </div>

        <div className="relative max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Watch, create and share — all in one place.
          </h2>
          <p className="mt-4 text-white/80">
            Discover great videos, build your channel and connect with people
            who love what you make.
          </p>
        </div>

        <p className="relative text-sm text-white/60">
          © {new Date().getFullYear()} Logo. All rights reserved.
        </p>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div
          className={`animate-rise w-full ${wide ? "max-w-xl" : "max-w-md"}`}
        >
          <div className="mb-6 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
              <Play size={16} className="fill-white" />
            </span>
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-xl font-extrabold text-transparent">
              Logo
            </span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900">
            {title}
          </h1>
          <p className="mt-1.5 text-sm text-zinc-500">{subtitle}</p>

          <div className="mt-7 rounded-3xl border border-zinc-200/70 bg-white p-6 shadow-xl shadow-zinc-900/5 sm:p-8">
            {children}
          </div>

          {footer && (
            <div className="mt-6 text-center text-sm text-zinc-600">
              {footer}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
