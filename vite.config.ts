import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  root: "client",
  // Aset relatif supaya halaman bisa disajikan dari path apa pun dan
  // tool statis (sloplint) bisa menemukan file CSS dari index.html.
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    // Jangan minify CSS: komentar stamp Hallmark harus bertahan di baris 1 CSS hasil build.
    cssMinify: false,
  },
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:3000",
      "/healthz": "http://localhost:3000",
    },
  },
});
