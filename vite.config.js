import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// app.html es la entrada de desarrollo. El index.html de la raíz es la versión
// ya compilada (todo en un solo archivo) que publica GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { outDir: "dist", rollupOptions: { input: "app.html" } },
});
