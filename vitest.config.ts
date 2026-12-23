import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const src = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  resolve: {
    // ให้ test อ่าน source ของ workspace package โดยตรง (ไม่ต้อง build ก่อน)
    alias: {
      "@app/core": src("./packages/core/src/index.ts"),
      "@app/queue": src("./packages/queue/src/index.ts"),
      "@app/lib-example": src("./packages/lib-example/src/index.ts"),
    },
  },
  test: {
    include: ["apps/**/*.test.ts", "packages/**/*.test.ts"],
    environment: "node",
  },
});
