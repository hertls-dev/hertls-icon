import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { catalogApi } from "./apps/playground/catalog-api";

export default defineConfig({
  root: "apps/playground",
  plugins: [react(), tailwindcss(), catalogApi(fileURLToPath(new URL(".", import.meta.url)))],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./apps/playground/src", import.meta.url)),
      "@hertls/icons-core": fileURLToPath(new URL("./packages/core/src/index.ts", import.meta.url)),
      "@hertls/icons-react": fileURLToPath(new URL("./packages/react/src/index.ts", import.meta.url)),
    },
  },
  build: {
    outDir: "../../dist/playground",
    emptyOutDir: true,
  },
});
