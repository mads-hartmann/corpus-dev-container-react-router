import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  // Dev server only: allow Ona's exposed-port hosts through Vite's Host-header
  // check. Requests reach the dev server via <port>--<env-id>.<runner-domain>
  // rather than localhost. The suffix rule covers all Ona runner subdomains.
  server: {
    allowedHosts: [".flex.doptig.cloud"],
  },
});
