const { defineConfig } = require("cypress");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

const host = "127.0.0.1";
const port = 5192;

module.exports = defineConfig({
  video: false,
  screenshotsFolder: join(tmpdir(), "wood-phase2c-local-audio-screens"),
  e2e: {
    baseUrl: `http://${host}:${port}`,
    specPattern: "cypress/local-audio/**/*.spec.js",
    pageLoadTimeout: 20000,
    async setupNodeEvents(on, config) {
      const { createServer } = await import("vite");
      const server = await createServer({
        root: config.projectRoot,
        mode: "local-audio",
        server: { host, port, strictPort: true, open: false },
      });
      await server.listen();
      on("after:run", () => server.close());
      return config;
    },
  },
});
