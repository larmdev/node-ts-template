# Project conventions

Monorepo: pnpm workspaces + TypeScript (ESM, Node 22+). อ่านไฟล์นี้ก่อนสร้างหรือแก้โค้ดทุกครั้ง

## Layout

- `apps/api` – HTTP API (Fastify). `src/app.ts` สร้าง app, `src/main.ts` เริ่ม server
- `apps/worker` – background jobs (BullMQ + Redis)
- `packages/core` – `config` (zod env), `logger` (pino), `AppError` ใช้ร่วมทุก app
- `packages/lib-example` – ตัวอย่าง library ที่ไม่ผูกกับ framework

## Rules

- Import ภายในโปรเจคต้องลงท้าย `.js` (ESM + NodeNext) เช่น `import { x } from "./x.js"`
- Import ข้าม package ใช้ชื่อ `@app/<name>` และต้องประกาศ `"@app/<name>": "workspace:*"` ใน package.json
- ห้ามอ่าน `process.env` ตรง ๆ ให้เพิ่มตัวแปรใน `packages/core/src/config.ts` แล้วใช้ `config`
- ใช้ `logger` จาก `@app/core` ห้ามใช้ `console.log`
- โยน `AppError` สำหรับ error ที่ client ควรเห็น (error handler จัดการแปลงเป็น response)
- ใช้ `zod` ตรวจ input ที่มาจากภายนอกทุกจุด
- ใช้ `import type` สำหรับ type-only import

## เพิ่ม feature ใหม่ใน API

สร้าง `apps/api/src/modules/<name>/` แล้วแยกไฟล์:

- `<name>.route.ts` – Fastify plugin (รับ/ตอบ HTTP เท่านั้น)
- `<name>.service.ts` – business logic (ไม่รู้จัก Fastify)
- `<name>.schema.ts` – zod schemas + inferred types
- `<name>.test.ts` – test ด้วย `app.inject()`

จากนั้น register ที่ `src/app.ts` ด้วย `app.register(<name>Routes, { prefix: "/<name>" })`

## เพิ่ม job ใหม่ใน worker

สร้าง `apps/worker/src/jobs/<name>.job.ts` (export ชื่อ job, data type, handler) แล้วลงทะเบียนใน `jobs/index.ts`

## เพิ่ม app/package ใหม่

คัดลอก `apps/api` หรือ `packages/lib-example` แล้วเปลี่ยน `name` ใน package.json เป็น `@app/<name>`
ถ้าเพิ่ม package ที่ app อื่นใช้ ให้เพิ่ม alias ใน `vitest.config.ts` และ `exports.source` ใน package.json ด้วย

## Commands

`pnpm dev` · `pnpm test` · `pnpm lint` · `pnpm typecheck` · `pnpm build`
