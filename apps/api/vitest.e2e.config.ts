import swc from "unplugin-swc";
import { defineConfig } from "vitest/config";
import { TEST_DATABASE_URL } from "./test/test-database.js";

export default defineConfig({
  plugins: [
    swc.vite({
      module: { type: "es6" },
    }),
  ],
  test: {
    environment: "node",
    include: ["test/**/*.e2e-spec.ts"],
    globalSetup: ["./test/setup-e2e.ts"],
    fileParallelism: false,
    env: {
      NODE_ENV: "test",
      PORT: "3001",
      DATABASE_URL: TEST_DATABASE_URL,
      CORS_ORIGIN: "http://localhost:3000",
    },
  },
});
