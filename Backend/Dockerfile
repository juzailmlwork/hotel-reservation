FROM node:24-alpine
WORKDIR /app

# Install dependencies first so this layer is cached between builds.
# --omit=dev skips jest, eslint, supertest (not needed to run the server).
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .

# Runtime defaults (safe to publish). Override with `docker run -e NAME=value`.
# Secrets are NOT set here: pass JWT_SECRET, SEED_ADMIN_PASSWORD at run time.
ENV PORT=5004 \
    JWT_EXPIRES_IN=1h \
    DATA_FILE=data.json \
    CORS_ORIGIN=http://localhost:3000

EXPOSE 5004
CMD ["npm", "start"]
