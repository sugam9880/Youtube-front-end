export function formatDuration(duration) {
  const total = Math.floor(Number(duration) || 0);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

export function formatViews(views) {
  return new Intl.NumberFormat("en", { notation: "compact" }).format(
    Number(views) || 0,
  );
}
