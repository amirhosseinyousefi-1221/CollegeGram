export function timeAgoFa(iso: string) {
  const now = new Date().getTime();
  const t = new Date(iso).getTime();
  const diff = Math.max(0, now - t);
  const s = Math.floor(diff / 1000);
  const m = Math.floor(s / 60);
  const h = Math.floor(m / 60);
  const d = Math.floor(h / 24);
  const w = Math.floor(d / 7);

  if (s < 60) return "همین الان";
  if (m < 60) return `${m} دقیقه پیش`;
  if (h < 24) return `${h} ساعت پیش`;
  if (d < 7) return `${d} روز پیش`;
  return `${w} هفته پیش`;
}
