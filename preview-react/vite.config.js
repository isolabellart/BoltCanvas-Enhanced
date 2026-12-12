import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/BoltCanvas-Enhanced/",
  build: { outDir: "dist", emptyOutDir: true }
});