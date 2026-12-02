import { hc } from "hono/client";
import { useState, useEffect } from "hono/jsx";

import type { AppType } from "../index.ts";
// import { client } from "./api.ts";

const client = hc<AppType>("/");

export function App() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const fetchGreeting = async () => {
      const res = await client.api.hello.$get({
        query: { name: "React" },
      });

      if (res.ok) {
        const data = await res.json();
        setGreeting(data.message);
      }
    };

    fetchGreeting();
  }, []);

  return <h1>{greeting || "Loading..."}</h1>;
}
