import { MoreVertical, Play } from "lucide-react";
import {
  formatDuration,
  formatViews,
} from "../FormatDuration.js/formatDuration.js";

export default function VideoCard({
  data,
  avatar,
  ownerName,
  onOpen,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  menuItems = [],
}) {
  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => e.key === "Enter" && onOpen()}
      className="group animate-rise relative cursor-pointer outline-none"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-zinc-200 shadow-sm ring-1 ring-black/5 transition duration-500 group-hover:-translate-y-0.5 group-hover:shadow-xl group-hover:shadow-indigo-500/15 group-focus-visible:ring-2 group-focus-visible:ring-indigo-500">
        <img
          src={data.thumbnail}
          alt={data.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
        <span className="absolute inset-0 m-auto flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-white/90 text-indigo-600 opacity-0 shadow-lg backdrop-blur transition duration-300 group-hover:scale-100 group-hover:opacity-100">
          <Play size={20} className="ml-0.5 fill-current" />
        </span>
        <span className="absolute bottom-2 right-2 rounded-lg bg-black/70 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white backdrop-blur">
          {formatDuration(data.duration)}
        </span>
      </div>

      {/* Info */}
      <div className="mt-3 flex gap-3">
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 shadow-sm ring-2 ring-white">
          {avatar ? (
            <img
              src={avatar}
              alt={ownerName || "avatar"}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-sm font-bold text-white">
              {ownerName?.charAt(0)?.toUpperCase() || "U"}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-zinc-900 transition-colors group-hover:text-indigo-700">
            {data.title}
          </h3>
          <p className="mt-1 truncate text-[13px] text-zinc-500">
            {ownerName && (
              <span className="font-medium text-zinc-600">{ownerName} · </span>
            )}
            {formatViews(data.views)} views
          </p>
        </div>

        {menuItems.length > 0 && (
          <div className="relative shrink-0">
            <button
              aria-label="More options"
              onClick={(e) => {
                e.stopPropagation();
                onToggleMenu();
              }}
              className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 focus:opacity-100 lg:opacity-0 lg:group-hover:opacity-100 ${
                menuOpen ? "bg-zinc-100 lg:opacity-100" : ""
              }`}
            >
              <MoreVertical size={18} />
            </button>

            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseMenu();
                  }}
                />
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="animate-pop absolute right-0 top-9 z-30 w-56 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-1.5 shadow-2xl shadow-zinc-900/10"
                >
                  {menuItems.map(({ label, icon: Icon, onClick, danger }) => (
                    <button
                      key={label}
                      onClick={() => {
                        onClick?.();
                        onCloseMenu();
                      }}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                        danger
                          ? "text-rose-600 hover:bg-rose-50"
                          : "text-zinc-700 hover:bg-zinc-100"
                      }`}
                    >
                      {Icon && (
                        <Icon
                          size={16}
                          className={danger ? "text-rose-400" : "text-zinc-400"}
                        />
                      )}
                      {label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
