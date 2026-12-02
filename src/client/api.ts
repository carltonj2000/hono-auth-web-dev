import { hc } from "hono/client";
import type { AppType } from "../../src/index.ts"; // Adjust path or workspace import

export const client = hc<AppType>("http://localhost:3000");
