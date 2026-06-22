import { serve } from "@hono/node-server";
import app from "./index";

const port = 3001;

// Log più chiaro e visibile
console.log("====================================");
console.log(" 🚀 Server Hono avviato");
console.log(` 🌐 URL: http://localhost:${port}`);
console.log("====================================");

serve({
  fetch: app.fetch,
  port
});
