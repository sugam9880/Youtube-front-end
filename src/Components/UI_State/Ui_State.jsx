import { AlertTriangle } from "lucide-react";

export function Page({ children, className = "" }) {
  return (
    <div
      className={`mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}

export function PageTitle({ title, subtitle, children }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function VideoGrid({ children }) {
  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {children}
    </div>
  );
}

export function VideoGridSkeleton({ count = 8 }) {
  return (
    <VideoGrid>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i}>
          <div className="shimmer aspect-video rounded-2xl" />
          <div className="mt-3 flex gap-3">
            <div className="shimmer h-9 w-9 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2 pt-1">
              <div className="shimmer h-3.5 w-11/12 rounded-full" />
              <div className="shimmer h-3 w-1/2 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </VideoGrid>
  );
}

export function ErrorState({ error }) {
  return (
    <div className="mx-auto mt-10 flex max-w-md flex-col items-center rounded-3xl border border-rose-100 bg-white p-8 text-center shadow-xl shadow-rose-500/5">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
        <AlertTriangle size={26} />
      </span>
      <h2 className="mt-4 text-lg font-bold text-zinc-900">
        Something went wrong
      </h2>
      <p className="mt-1 break-words text-sm text-zinc-500">
        {error?.message || String(error)}
      </p>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, text, children }) {
  return (
    <div className="mx-auto mt-6 flex min-h-[300px] w-full max-w-2xl flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-200 bg-white/60 px-6 py-10 text-center">
      {Icon && (
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-100 text-indigo-600">
          <Icon size={28} />
        </span>
      )}
      <h2 className="mt-4 text-lg font-bold text-zinc-900">{title}</h2>
      {text && <p className="mt-1 max-w-sm text-sm text-zinc-500">{text}</p>}
      {children}
    </div>
  );
}
