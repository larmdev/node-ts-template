# build:  docker build --build-arg APP=api -t my-api .
#         docker build --build-arg APP=worker -t my-worker .
ARG NODE_VERSION=22

FROM node:${NODE_VERSION}-alpine AS build
ARG APP=api
RUN corepack enable
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile
# build app พร้อม package ที่มันพึ่งพา (core ฯลฯ)
RUN pnpm --filter "@app/${APP}..." build
# สร้างโฟลเดอร์ที่มีเฉพาะ production dependencies
RUN pnpm --filter "@app/${APP}" deploy --prod /out

FROM node:${NODE_VERSION}-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /out .
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
