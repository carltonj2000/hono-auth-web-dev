import { db } from "../../db/db.ts";
import Authors from "./authors.tsx";

import { Hono } from "hono";
const app = new Hono();

app.get("/", async (c) => {
  const authors = await db.query.AuthorTable.findMany();
  return c.html(<Authors authors={authors} />);
});

export default app;
