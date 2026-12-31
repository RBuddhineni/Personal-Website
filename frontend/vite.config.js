import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // phones and cameras often export uppercase extensions
  assetsInclude: ["**/*.JPG", "**/*.JPEG", "**/*.PNG"],
  server: {
    port: 3000,
    proxy: {
      "/api": {
        target: `http://localhost:${process.env.API_PORT || 3001}`,
        changeOrigin: true,
      },
    },
  },
});
