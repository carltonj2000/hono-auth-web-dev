import { sValidator } from "@hono/standard-validator";
import { Hono } from "hono";
import z from "zod";

const app = new Hono();

const createAuthorSchema = z.object({
  name: z.string().min(1),
  birthday: z.coerce.date().optional(),
});

const authorSchema = createAuthorSchema.extend({
  id: z.string().min(1),
});

type AuthorT = z.infer<typeof authorSchema>;

const authors: AuthorT[] = [
  { id: "1", name: "Kyle", birthday: new Date() },
  { id: "2", name: "Salley" },
];

const updateAuthorSchema = z.object({
  name: z.string().min(1).optional(),
  birthday: z.coerce.date().nullable().optional(),
});

app.get("/", (c) => {
  return c.json(authors);
});

app.get("/:id", (c) => {
  const id = c.req.param("id");
  const author = authors.find((a) => a.id == id);
  if (author == null) return c.json({ error: "Author not found" }, 404);
  return c.json(author);
});

app.post("/", sValidator("json", createAuthorSchema), (c) => {
  const data = c.req.valid("json");
  const author = { id: crypto.randomUUID(), ...data };
  authors.push(author);
  return c.json(author, 201);
});

app.put("/:id", sValidator("json", updateAuthorSchema), (c) => {
  const id = c.req.param("id");
  const data = c.req.valid("json");
  const authorOld = authors.find((a) => a.id == id);
  if (authorOld === null) return c.json({ error: "Author not found" }, 404);
  const author = { ...authorOld, ...data } as AuthorT;
  const index = authors.findIndex((author) => author.id === id);
  authors[index] = author;
  return c.json(author);
});

app.delete("/:id", (c) => {
  const id = c.req.param("id");
  const index = authors.findIndex((a) => a.id == id);
  if (index === -1) return c.json({ error: "Author not found" }, 404);
  authors.splice(index, 1);
  return c.body(null, 204);
});

export default app;
