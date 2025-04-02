import { defineConfig, devices } from "@playwright/test";

let allWebServers = [
  {
    command: "pnpm start",
    url: "http://127.0.0.1:3001",
  }
]

if (process.env.WEB_SERVERS !== undefined ) {
  allWebServers = allWebServers.concat(JSON.parse(process.env.WEB_SERVERS));
}

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  retries: 1,
  workers: 1,
  reporter: "html",
  use: {
    baseURL: "http://127.0.0.1:3001",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
  ],
  webServer: allWebServers,
});
