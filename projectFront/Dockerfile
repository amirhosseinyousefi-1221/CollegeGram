# ---------- Stage 1: Build ----------
FROM node:20-alpine AS builder

# فعال‌سازی pnpm
RUN corepack enable && corepack prepare pnpm@latest --activate

WORKDIR /app

# فقط فایل‌های وابستگی برای کش بهتر
COPY package.json pnpm-lock.yaml ./

# نصب وابستگی‌ها در حالت قفل‌شده
RUN pnpm install --frozen-lockfile

# کپی کل سورس
COPY . .

# ساخت خروجی production (فرض بر اینه که خروجی در dist می‌ریزه)
RUN pnpm run build


# ---------- Stage 2: Serve (بدون Nginx) ----------
FROM node:20-alpine AS runner

WORKDIR /app

# فقط خروجی build کافی‌ست
COPY --from=builder /app/dist ./dist

# یک سرور استاتیک سبک نصب می‌کنیم (serve)
RUN npm i -g serve

# پورت دلخواه؛ 8080 رایج‌تره در کانتینرها
EXPOSE 8080

# -s برای SPA fallback به index.html
# -l 8080 برای گوش دادن روی پورت 8080
CMD ["serve", "-s", "dist", "-l", "8080"]
