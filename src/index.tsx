import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { logger } from "hono/logger";

import authorRoutes from "./routes/author.ts";
import apiRoutes from "./routes/api.ts";
import { env } from "./data/env.ts";

const app = new Hono();

app.use(logger());
const routes = app.route("/authors", authorRoutes).route("/api", apiRoutes).get("/", (c) => {
  return c.html(<h1>hi </h1>);
});

export type AppType = typeof routes;

export default app;

/*
serve(
  {
    fetch: app.fetch,
    port: env.PORT,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
*/
