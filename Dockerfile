# ==========================================
# STAGE 1: Build the React Application
# ==========================================
FROM node:20-alpine AS build

WORKDIR /app

# Copy dependency catalogs
COPY package.json package-lock.json ./

# Install project dependencies
RUN npm ci

# Copy full application codebase
COPY . .

# Compile the TypeScript build output
RUN npm run build

# ==========================================
# STAGE 2: Host on Nginx Production Server
# ==========================================
FROM nginx:alpine

# Copy custom Nginx configuration if needed (otherwise defaults)
# Copy build output from Stage 1 to Nginx directory
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
