import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    // Allow the Ona forwarded-port host through Vite's Host-header check in dev.
    allowedHosts: process.env.ONA_ALLOWED_HOST
      ? [process.env.ONA_ALLOWED_HOST]
      : [],
  },
});
