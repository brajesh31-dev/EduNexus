const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  use: { baseURL: "http://127.0.0.1:8173", channel: process.env.EDUNEXUS_BROWSER || undefined },
  webServer: {
    command: "node tests/server.cjs",
    url: "http://127.0.0.1:8173",
    reuseExistingServer: false
  }
});
