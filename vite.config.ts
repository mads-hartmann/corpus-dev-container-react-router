import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    // Bind to all interfaces and accept forwarded Host headers so the dev
    // server is reachable through the Ona environment's port forwarding.
    host: true,
    allowedHosts: true,
  },
});
