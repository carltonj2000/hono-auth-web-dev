import devServer from "@hono/vite-dev-server";
import { defineConfig } from "vite";

import build from "@hono/vite-build/node";

export default defineConfig(({ mode }) => {
  if (mode === "client")
    return {
      esbuild: {
        jsxImportSource: "hono/jsx/dom", // Optimized for hono/jsx/dom
      },
      build: {
        rollupOptions: {
          input: "./src/client/App.tsx",
          output: {
            entryFileNames: "static/client.js",
          },
        },
      },
    };

  return {
    plugins: [
      build({
        entry: "src/index.tsx",
        staticRoot: "./dist",
      }),
      devServer({
        entry: "src/index.tsx",
      }),
    ],
  };
});
