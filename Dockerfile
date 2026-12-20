# Development stage
FROM node:24-alpine AS development

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install all dependencies for development
RUN npm ci

# Copy source code
COPY . .

ENV NODE_ENV=development
# PORT and FRONTEND_PORT_INTERNAL will be set by docker-compose from env file

# Start development server
CMD ["npm", "run", "dev"]

# Build stage
FROM node:24-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install all dependencies (needed for build)
RUN npm ci

# Copy source code
COPY . .

# No build-time platform URL - will be configured at runtime

# Build the application
RUN npm run build

# Production stage - ultra-optimized for size
FROM node:24-alpine AS production

# Install only essential packages
RUN apk add --no-cache dumb-init

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nextjs -u 1001

WORKDIR /app

# Required at build time to select the single manifest to embed (example: 0.2.9)
ARG SYSTEM_VERSION

# Copy only the built Next.js application (standalone mode)
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
COPY --from=builder /app/system-manifests/base/system-base-v${SYSTEM_VERSION}.yml ./system-manifests/base/system-base-v${SYSTEM_VERSION}.yml

# Change ownership to non-root user
RUN chown -R nextjs:nodejs /app
USER nextjs

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV HOSTNAME=0.0.0.0
# FRONTEND_PORT_INTERNAL will be set at runtime via docker-compose from env file
# Platform URL will be set at runtime via docker-compose

# Use dumb-init for proper signal handling
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "server.js"]