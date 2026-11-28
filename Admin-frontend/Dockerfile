FROM node:24-alpine
WORKDIR /app

# Install dependencies first so this layer is cached between builds
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Vite bakes VITE_* variables into the bundle at BUILD time,
# so the API URL must be passed as a build argument.
ARG VITE_API_URL=http://localhost:5004/api
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# Serve the built app with Vite's preview server
EXPOSE 3000
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3000"]
