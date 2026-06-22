import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";

const app = new Hono();
const prisma = new PrismaClient();

app.post("/", async (c) => {
  try {
    const data = await c.req.json();

    const build = await prisma.build.create({
      data: {
        name: data.name ?? "Configurazione",
        familyId: data.familyId,
        totalPrice: data.totalPrice
      }
    });

    for (const componentId of data.componentIds) {
      await prisma.buildItem.create({
        data: {
          buildId: build.id,
          componentId,
          quantity: 1
        }
      });
    }

    return c.json({ success: true, buildId: build.id });
  } catch (error) {
    console.error(error);
    return c.json({ error: "Errore nel salvataggio della build" }, 500);
  }
});

app.get("/", async (c) => {
  const builds = await prisma.build.findMany({
    include: {
      items: { include: { component: true } },
      family: true
    },
    orderBy: { createdAt: "desc" }
  });

  return c.json(builds);
});

app.delete("/:id", async (c) => {
  const id = Number(c.req.param("id"));

  await prisma.buildItem.deleteMany({
    where: { buildId: id }
  });

  await prisma.build.delete({
    where: { id }
  });

  return c.json({ success: true });
});

export default app;
