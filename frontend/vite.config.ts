import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      // Wait until a file is fully saved. Otherwise Vite can cache a half-written
      // module and show a blank page until that file is saved again.
      awaitWriteFinish: { stabilityThreshold: 100, pollInterval: 20 },
    },
  },
});
