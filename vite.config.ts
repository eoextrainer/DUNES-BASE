import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          email: ["@emailjs/browser"]
        }
      }
    }
  },
  server: {
    host: "127.0.0.1",
    port: 5180,
    strictPort: true
  }
});
