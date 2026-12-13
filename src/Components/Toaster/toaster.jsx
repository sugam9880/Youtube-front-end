import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useToastStore } from "../store/toastStore.js";

const styles = {
  success: { icon: CheckCircle2, box: "bg-emerald-50 text-emerald-600" },
  error: { icon: AlertCircle, box: "bg-rose-50 text-rose-600" },
  info: { icon: Info, box: "bg-indigo-50 text-indigo-600" },
};

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:items-end"
    >
      {toasts.map((t) => {
        const { icon: Icon, box } = styles[t.type] || styles.info;
        return (
          <div
            key={t.id}
            className="animate-rise pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white p-3 pr-2 shadow-2xl shadow-zinc-900/10"
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${box}`}
            >
              <Icon size={18} />
            </span>
            <p className="min-w-0 flex-1 text-sm font-semibold text-zinc-800">
              {t.message}
            </p>
            <button
              onClick={() => dismiss(t.id)}
              aria-label="Dismiss"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
