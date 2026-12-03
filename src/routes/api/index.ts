import { sValidator } from "@hono/standard-validator";
import { Hono } from "hono";
import z from "zod";
const app = new Hono();

app.get(
  "/hello",
  sValidator("query", z.object({ name: z.string() })),
  async (c) => {
    const { name } = c.req.valid("query");
    return c.json({ message: `Hello, ${name}` });
  },
);

export default app;
