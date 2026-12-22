FROM node:24-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY . .

RUN npm install

FROM node:24-alpine AS runner
WORKDIR /app

ENV NODE_ENV=development

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3001

CMD ["npx", "tsx", "--env-file=.env.development", "./src/server.js"]