import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  testMatch: /portfolio\.spec\.mjs/,
  fullyParallel: true,
  workers: 2,
  timeout: 120000,
  use: {
    launchOptions: {
      executablePath: process.env.CHROME_BIN,
      args: [
        "--enable-unsafe-swiftshader",
        "--use-gl=angle",
        "--use-angle=swiftshader",
      ],
    },
  },
});
