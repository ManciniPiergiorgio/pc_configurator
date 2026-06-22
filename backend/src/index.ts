import { Hono } from "hono";
import { cors } from "hono/cors";

import pcfamilyRouter from "./api/pcfamily";
import cpuRouter from "./cpu";
import componentsRouter from "./routes/components";
import buildsRouter from "./routes/builds";
import fullComponents from "./routes/components"; // ⭐ IL FILE GIUSTO

const app = new Hono();

app.use("*", cors());

app.route("/pcfamily", pcfamilyRouter);
app.route("/cpu", cpuRouter);

app.route("/components", componentsRouter);
app.route("/builds", buildsRouter);

// ⭐ MONTA TUTTE LE ROUTE (RAM, STORAGE, NOTEBOOK…)
app.route("/", fullComponents);

export default app;
