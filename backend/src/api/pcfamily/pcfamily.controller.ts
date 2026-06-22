import { Context } from "hono";
import { pcfamilyService } from "./pcfamily.service";

export const getAll = async (c: Context) => {
  const families = await pcfamilyService.getAll();
  return c.json(families);
};

export const getById = async (c: Context) => {
  const id = Number(c.req.param("id"));
  const family = await pcfamilyService.getById(id);

  if (!family) {
    return c.json({ error: "PCFamily not found" }, 404);
  }

  return c.json(family);
};

export const create = async (c: Context) => {
  const body = await c.req.json();
  const family = await pcfamilyService.create(body.name);
  return c.json(family, 201);
};

export const remove = async (c: Context) => {
  const id = Number(c.req.param("id"));
  await pcfamilyService.remove(id);
  return c.json({ message: "Deleted successfully" });
};
