import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react-swc"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [tailwindcss(), react()],
  test: {
    globals: true,
    environment: "happy-dom",
    includeTaskLocation: true,
    setupFiles: ["./src/__test__/setup.ts"],
  },
})
