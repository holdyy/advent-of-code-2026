import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Only run real days; template/ is just a blueprint for new days
    include: ["src/**/*.test.ts"],
  },
});
