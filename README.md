# node-ts-template

Template สำหรับ Node.js + TypeScript แบบ monorepo (pnpm) มี API, worker และ shared packages พร้อมใช้

## โครงสร้าง

```
apps/
  api/          Fastify API  (modules/<feature>/{route,service,schema,test})
  worker/       BullMQ worker (jobs/*.job.ts)
packages/
  core/         config (zod), logger (pino), AppError
  lib-example/  ตัวอย่าง library
```

## เริ่มใช้งาน

```bash
# สร้างโปรเจคใหม่จาก template นี้ (เลือกอย่างใดอย่างหนึ่ง)
gh repo create my-project --template <user>/node-ts-template --private --clone
npx degit <user>/node-ts-template my-project

cd my-project
corepack enable
pnpm install
cp .env.example .env
docker compose up -d      # redis + postgres สำหรับ dev
pnpm dev                  # api ที่ http://localhost:3000/health
```

## คำสั่ง

| คำสั่ง | ทำอะไร |
| --- | --- |
| `pnpm dev` | รันทุก app แบบ watch |
| `pnpm build` | build ทุก package/app |
| `pnpm test` | รัน Vitest |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | ตรวจ type ทุก package |
| `pnpm start:api` / `pnpm start:worker` | รันตัวที่ build แล้ว |

## ตัดส่วนที่ไม่ใช้

- ไม่ต้องการ worker: ลบ `apps/worker`
- ไม่ต้องการ API: ลบ `apps/api`
- ไม่ต้องการ library ตัวอย่าง: ลบ `packages/lib-example` และ alias ใน `vitest.config.ts`

## Docker

```bash
docker build --build-arg APP=api -t my-api .
docker build --build-arg APP=worker -t my-worker .
```

กติกาการเพิ่ม feature/job ดูใน [AGENTS.md](AGENTS.md)
