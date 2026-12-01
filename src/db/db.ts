import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../data/env.ts";
import { relations } from "./relations.ts";

export const db = drizzle({
  connection: {
    host: env.DB_HOST,
    port: env.DB_PORT,
    database: env.DB_NAME,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
  },
  relations,
});
