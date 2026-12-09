import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: process.env.LAB_URL ?? "http://localhost:5174", channel: "chrome" },
});
