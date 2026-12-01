import { defineConfig } from "drizzle-kit";
import { env } from "./src/data/env.ts";

export default defineConfig({
  out: "./src/db/migrations",
  schema: "./src/db/schemas.ts",
  dialect: "postgresql",
  verbose: true,
  dbCredentials: {
    host: env.DB_HOST,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    user: env.DB_USER,
    port: env.DB_PORT,
    ssl: false,
  },
});
