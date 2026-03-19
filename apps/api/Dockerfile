# Node 20; build and run API from monorepo root (Nx build).
FROM node:20-alpine

RUN corepack enable pnpm

WORKDIR /app

COPY package.json pnpm-lock.yaml* ./
COPY apps/api/package.json apps/api/
COPY nx.json .
COPY tsconfig.base.json ./
COPY apps/api/tsconfig.json apps/api/tsconfig.app.json apps/api/
COPY apps/api/webpack.config.js apps/api/
COPY apps/api/src apps/api/src
COPY . .

RUN pnpm install --frozen-lockfile
RUN pnpm nx sync
RUN pnpm nx build api --skip-nx-cache

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "apps/api/dist/main.js"]
