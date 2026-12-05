import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  test: { environment: "node", include: ["src/**/*.test.ts"] },
  resolve: {
    // Oskar's file stands in for the app's content.ts; everything else as in the app.
    alias: [
      { find: "@/core/domain/krimi/content", replacement: at("./inhalte/content.ts") },
      { find: /^@\//, replacement: `${at("./src")}/` },
    ],
  },
});
