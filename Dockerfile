FROM oven/bun:1-alpine AS builder
WORKDIR /app

COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile || bun install

COPY . .
RUN bun run build

FROM oven/bun:1-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./server.ts
COPY --from=builder /app/gcsStore.ts ./gcsStore.ts
COPY --from=builder /app/src/data ./src/data
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000
CMD ["bun", "run", "server.ts"]
