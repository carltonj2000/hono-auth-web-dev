import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { logger } from "hono/logger";

import authorRoutes from "./routes/author.ts";
import { env } from "./data/env.ts";

const app = new Hono();

app.use(logger());
const routes = app.route("/authors", authorRoutes);

export type AppType = typeof routes;

serve(
  {
    fetch: app.fetch,
    port: env.PORT,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
