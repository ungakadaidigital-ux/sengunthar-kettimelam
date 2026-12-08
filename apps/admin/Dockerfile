FROM node:22-alpine AS builder
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

COPY . .
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @kettimelam/shared build
RUN pnpm --filter @kettimelam/ui build
RUN pnpm --filter @kettimelam/admin build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV production
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# public ஃபோல்டர் இல்லாததால் இந்த வரி நீக்கப்பட்டுள்ளது
# COPY --from=builder /app/apps/admin/public ./apps/admin/public

COPY --from=builder --chown=nextjs:nodejs /app/apps/admin/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/admin/.next/static ./apps/admin/.next/static

USER nextjs
EXPOSE 3001
ENV PORT 3001
CMD ["node", "apps/admin/server.js"]
