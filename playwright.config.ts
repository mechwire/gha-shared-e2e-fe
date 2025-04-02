import { defineConfig, devices } from "@playwright/test";

let allWebServers = [
  {
    command: "pnpm start",
    url: "http://127.0.0.1:3001",
  },
];

// The server you want to use primarily (FE server) should come last; otherwise, you'll get `ECONNREFUSED`
if (process.env.WEB_SERVERS !== undefined) {
  allWebServers = JSON.parse(process.env.WEB_SERVERS).concat(allWebServers);
}

console.log(allWebServers);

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
