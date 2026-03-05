import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react-swc"
import path from "path"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "happy-dom",
    includeTaskLocation: true,
    setupFiles: ["./src/__test__/setup.ts"],
    include: ["./src/**/*.{test,spec}.?(c|m)[jt]s?(x)"],
  },
})
