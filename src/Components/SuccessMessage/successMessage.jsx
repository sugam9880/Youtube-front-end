import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SuccessMessage({
  title = "Success!",
  message,
  primary, // { label, to }
  secondary, // { label, to }
  redirectTo, // optional: auto-redirect
  redirectAfter = 3000,
  fullScreen = true,
}) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!redirectTo) return;
    const t = setTimeout(
      () => navigate(redirectTo, { replace: true }),
      redirectAfter,
    );
    return () => clearTimeout(t);
  }, [redirectTo, redirectAfter, navigate]);

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-zinc-50 px-4 ${
        fullScreen ? "min-h-screen" : "min-h-[60vh]"
      }`}
    >
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-3xl" />

      <div className="animate-rise relative w-full max-w-sm rounded-3xl border border-zinc-200/70 bg-white p-8 text-center shadow-2xl shadow-zinc-900/5">
        {/* Animated check */}
        <div className="relative mx-auto h-20 w-20">
          <span
            className="absolute inset-0 animate-ping rounded-full bg-emerald-400/30"
            style={{ animationIterationCount: 2 }}
          />
          <span className="animate-pop-scale relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/30">
            <svg
              viewBox="0 0 52 52"
              className="h-10 w-10"
              fill="none"
              stroke="white"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path className="draw-check" d="M14 27l8 8 16-16" />
            </svg>
          </span>
        </div>

        <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-zinc-900">
          {title}
        </h2>
        {message && (
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-500">
            {message}
          </p>
        )}

        {(primary || secondary) && (
          <div className="mt-7 flex flex-col gap-3">
            {primary && (
              <Link
                to={primary.to}
                className="flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 active:scale-[0.98]"
              >
                {primary.label}
              </Link>
            )}
            {secondary && (
              <Link
                to={secondary.to}
                className="flex h-11 items-center justify-center rounded-xl border border-zinc-200 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        )}

        {redirectTo && (
          <div className="mt-6">
            <div className="h-1 overflow-hidden rounded-full bg-zinc-100">
              <div
                className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-600 to-violet-600"
                style={{
                  animation: `shrink ${redirectAfter}ms linear forwards`,
                }}
              />
            </div>
            <p className="mt-2 text-xs text-zinc-400">Redirecting...</p>
          </div>
        )}
      </div>
    </div>
  );
}
