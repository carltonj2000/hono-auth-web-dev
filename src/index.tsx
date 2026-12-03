import { Hono } from "hono";
import { logger } from "hono/logger";

import authorRoutes from "./routes/authors/index.tsx";
import authorApiRoutes from "./routes/api/author.ts";
import apiRoutes from "./routes/api/index.ts";

const app = new Hono();

app.use(logger());
const routes = app
  .route("/api/authors", authorApiRoutes)
  .route("/authors", authorRoutes)
  .route("/api", apiRoutes)
  .get("/", (c) => {
    return c.html(<h1>hi there carlton</h1>);
  });

export type AppType = typeof routes;

export default app;

/*
import { serve } from "@hono/node-server";
import { env } from "./data/env.ts";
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
