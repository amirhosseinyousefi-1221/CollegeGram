export const API_URL =
  (import.meta.env?.VITE_API_URL as string | undefined)?.replace(/\/$/, "") ||
  "http://37.32.25.44:3000/api"; // <-- آدرس عمومی بک‌اندت (در صورت نیاز تغییر بده)
