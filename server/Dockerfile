# Stage 1: Build
FROM node:20-alpine AS builder

ARG APP_VERSION
ENV APP_VERSION=${APP_VERSION}

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# If there were a build step (e.g. TypeScript), we would run it here:
# RUN npm run build

# Stage 2: Production
FROM node:20-alpine AS production

ARG APP_VERSION
ENV NODE_ENV=production
ENV APP_VERSION=${APP_VERSION}

WORKDIR /app

# Install production dependencies only
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts

# Copy source code from builder
COPY --from=builder /app/src ./src

# Add production-only files if any
# COPY --from=builder /app/public ./public

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nodejs
RUN chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:5000/health || exit 1

CMD ["node", "src/server.js"]
