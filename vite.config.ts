import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Keep readable function names in production while diagnosing an
    // environment-specific navigation crash; size cost is acceptable for a demo.
    minify: false,
  },
});
