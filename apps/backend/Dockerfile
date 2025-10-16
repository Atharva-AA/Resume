FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY tsconfig.json ./
COPY src ./src
COPY prisma ./prisma
RUN npx prisma generate || true
RUN npm run build
CMD ["node", "dist/index.js"]
