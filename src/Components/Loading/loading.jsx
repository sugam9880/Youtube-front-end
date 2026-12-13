import { Play } from "lucide-react";

export default function Loading({
  message = "Loading, please wait...",
  fullScreen = true,
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-zinc-50 px-4 ${
        fullScreen ? "min-h-screen" : "min-h-[60vh]"
      }`}
    >
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-fuchsia-300/30 blur-3xl" />

      <div className="animate-fade relative flex flex-col items-center text-center">
        <div className="relative h-20 w-20">
          <span
            className="absolute inset-0 animate-ping rounded-full bg-indigo-400/20"
            style={{ animationDuration: "1.8s" }}
          />
          <span className="absolute inset-0 animate-spin rounded-full border-4 border-indigo-100 border-t-violet-600" />
          <span className="absolute inset-3 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30">
            <Play size={18} className="ml-0.5 fill-white" />
          </span>
        </div>

        <p className="mt-6 text-sm font-semibold text-zinc-700">{message}</p>

        <div className="mt-3 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
