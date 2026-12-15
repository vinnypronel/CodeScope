import { defineConfig } from "@playwright/test";
const browser = process.env.CODESCOPE_TEST_BROWSER ?? "edge";
if (!["edge", "chrome", "firefox"].includes(browser)) {
  throw new Error("CODESCOPE_TEST_BROWSER must be edge, chrome, or firefox");
}
export default defineConfig({
  testDir: "./tests/browser",
  use: {
    baseURL: "http://127.0.0.1:3127",
    browserName: browser === "firefox" ? "firefox" : "chromium",
    launchOptions:
      browser === "firefox"
        ? {}
        : { channel: browser === "chrome" ? "chrome" : "msedge" },
  },
  webServer: {
    command: "npm run dev -- --port 3127",
    url: "http://127.0.0.1:3127",
    reuseExistingServer: true,
  },
  reporter: [["list"], ["html", { open: "never" }]],
});
