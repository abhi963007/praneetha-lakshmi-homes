import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { port: 3005 },
  preview: { port: 3005 },
  build: {
    rollupOptions: {
      output: {
        // keep the big libraries in their own long-cached chunks
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          motion: ["motion/react"],
          vendor: ["lenis", "lenis/react", "embla-carousel-react", "clsx", "tailwind-merge"],
        },
      },
    },
  },
});
