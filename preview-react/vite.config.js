import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site for the renamed Bancarella repository.
  base: "/Bancarella/",
  build: { outDir: "dist", emptyOutDir: true }
});
