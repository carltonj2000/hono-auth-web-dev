import { useEffect, useState } from "react";
import { client } from "./api.ts";

export function App() {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const fetchGreeting = async () => {
      // Fully typed query parameters and response!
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
