import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: "jsdom",
    globals: true,
    cache: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      reportsDirectory: "./coverage",
      exclude: ["src/main.ts", "src/router/**"],
    },
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)), 
    },
    include: ["src/**/*.spec.ts", "src/**/*.spec.tsx"], // dónde buscar tests
  },
});
