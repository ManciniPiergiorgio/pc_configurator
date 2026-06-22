import { Hono } from "hono";
import * as controller from "./pcfamily.controller";

const router = new Hono();

router.get("/", controller.getAll);
router.get("/:id", controller.getById);
router.post("/", controller.create);
router.delete("/:id", controller.remove);

export default router;
