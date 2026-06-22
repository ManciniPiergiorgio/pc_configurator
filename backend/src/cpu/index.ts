import { Hono } from "hono";
import * as controller from "./cpu.controller";

const router = new Hono();

// GET /cpu?familyId=1
router.get("/", controller.getAllByFamily);

export default router;
