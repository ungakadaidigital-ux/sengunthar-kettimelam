# ---------- Builder ----------
FROM node:22-alpine AS builder
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

COPY . .
RUN pnpm install --frozen-lockfile

# Workspace packages first (api depends on shared)
RUN pnpm --filter @kettimelam/shared build

# Prisma client + API build
RUN pnpm --filter @kettimelam/api prisma:generate
RUN pnpm --filter @kettimelam/api build

# ---------- Runner ----------
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

# Workspace manifests (pnpm needs them to resolve symlinks)
COPY --from=builder /app/package.json /app/pnpm-workspace.yaml /app/pnpm-lock.yaml ./
COPY --from=builder /app/apps/api/package.json ./apps/api/
COPY --from=builder /app/packages/shared/package.json ./packages/shared/
COPY --from=builder /app/packages/ui/package.json ./packages/ui/

# Built artifacts
COPY --from=builder /app/packages/shared/dist ./packages/shared/dist
COPY --from=builder /app/apps/api/dist ./apps/api/dist
COPY --from=builder /app/apps/api/prisma ./apps/api/prisma

# node_modules (prisma client included)
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/apps/api/node_modules ./apps/api/node_modules
COPY --from=builder /app/packages/shared/node_modules ./packages/shared/node_modules

WORKDIR /app/apps/api
EXPOSE 4000

# Migrations first, then start API
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main.js"]
