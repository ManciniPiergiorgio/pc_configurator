import { Context } from "hono";
import { cpuService } from "./cpu.service";

export const getAllByFamily = async (c: Context) => {
  const familyId = Number(c.req.query("familyId"));

  if (!familyId) {
    return c.json({ error: "familyId mancante" }, 400);
  }

  const cpus = await cpuService.getByFamily(familyId);
  return c.json(cpus);
};
