import { defineConfig } from "vite";

// 정적 사이트는 ../docs 로 빌드한다
export default defineConfig({
  base: "./",
  build: { outDir: "../docs", emptyOutDir: false, chunkSizeWarningLimit: 2500 },
  server: { proxy: { "/api": "http://127.0.0.1:8790" } },
});
