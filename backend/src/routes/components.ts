import { Hono } from "hono";
import { PrismaClient } from "@prisma/client";

const app = new Hono();
const prisma = new PrismaClient();

console.log("🔥 BACKEND CARICATO CON QUESTO FILE");

/* ============================================================
   CPU LIST
   ============================================================ */
app.get("/cpu", async (c) => {
  const cpuList = await prisma.component.findMany({
    where: { category: { name: "CPU" } },
    orderBy: { price: "asc" }
  });
  return c.json(cpuList);
});

/* ============================================================
   GPU COMPATIBILI
   ============================================================ */
app.get("/gpu", async (c) => {
  const motherboardId = Number(c.req.query("motherboardId"));
  if (!motherboardId) return c.json({ error: "Missing motherboardId" }, 400);

  const motherboard = await prisma.component.findUnique({
    where: { id: motherboardId }
  });

  if (!motherboard) return c.json({ error: "Motherboard not found" }, 404);

  const gpus = await prisma.component.findMany({
    where: { category: { name: "GPU" } }
  });

  const filtered = gpus.filter((gpu) => {
    const gpuSpecs = gpu.specs as any;
    return (
      gpuSpecs.pciVersion === "PCIe 4.0" || gpuSpecs.pciVersion === "PCIe 3.0"
    );
  });

  return c.json(filtered);
});

/* ============================================================
   CASE LIST
   ============================================================ */
app.get("/case", async (c) => {
  const caseList = await prisma.component.findMany({
    where: { category: { name: "CASE" } },
    orderBy: { price: "asc" }
  });
  return c.json(caseList);
});

/* ============================================================
   MOTHERBOARD COMPATIBILI
   ============================================================ */
app.get("/motherboards", async (c) => {
  try {
    const cpuId = Number(c.req.query("cpuId"));

    const cpu = await prisma.component.findUnique({
      where: { id: cpuId },
      include: { category: true, family: true }
    });

    if (!cpu) return c.json({ error: "CPU non trovata" }, 404);

    const cpuSocket = (cpu.specs as any).socket;

    const motherboardCategory = await prisma.componentCategory.findFirst({
      where: { name: "MOTHERBOARD" }
    });

    if (!motherboardCategory) {
      return c.json({ error: "Categoria MOTHERBOARD non trovata" }, 404);
    }

    const motherboards = await prisma.component.findMany({
      where: {
        categoryId: motherboardCategory.id,
        familyId: cpu.familyId,
        specs: {
          path: ["socket"],
          equals: cpuSocket
        }
      },
      orderBy: { price: "asc" }
    });

    return c.json(motherboards);
  } catch (error) {
    return c.json({ error: "Errore interno" }, 500);
  }
});

/* ============================================================
   RAM PER NOTEBOOK (senza motherboard)
   ============================================================ */
app.get("/ram", async (c) => {
  try {
    const family = c.req.query("family");

    if (!family) {
      return c.json({ error: "Parametro 'family' mancante" }, 400);
    }

    const ramList = await prisma.component.findMany({
      where: {
        category: { name: "RAM" },
        family: { name: family }
      },
      orderBy: { price: "asc" }
    });

    return c.json(ramList);
  } catch (error) {
    console.error("❌ Errore RAM Notebook:", error);
    return c.json({ error: "Errore interno" }, 500);
  }
});

/* ============================================================
   RAM COMPATIBILE DESKTOP (richiede motherboard)
   ============================================================ */
app.get("/ram/desktop", async (c) => {
  console.log("🔥 RAM DESKTOP ENDPOINT ATTIVO");

  try {
    const motherboardId = Number(c.req.query("motherboardId"));

    if (!motherboardId) {
      return c.json({ error: "Parametro 'motherboardId' mancante" }, 400);
    }

    const motherboard = await prisma.component.findUnique({
      where: { id: motherboardId },
      include: { category: true, family: true }
    });

    if (!motherboard) return c.json({ error: "Motherboard non trovata" }, 404);

    const mbSpecs = motherboard.specs as any;
    const supportedType = mbSpecs.ramType;
    const maxSpeed = parseInt(mbSpecs.maxRamSpeed);

    const ramList = await prisma.component.findMany({
      where: {
        category: { name: "RAM" },
        familyId: motherboard.familyId,
        specs: {
          path: ["type"],
          equals: supportedType
        }
      },
      orderBy: { price: "asc" }
    });

    const filtered = ramList.filter((ram) => {
      const speed = parseInt((ram.specs as any).speed);
      return speed <= maxSpeed;
    });

    return c.json(filtered);
  } catch (error) {
    console.error("❌ Errore RAM Desktop:", error);
    return c.json({ error: "Errore interno" }, 500);
  }
});

/* ============================================================
   STORAGE PER NOTEBOOK (senza motherboard)
   ============================================================ */
app.get("/storage", async (c) => {
  try {
    const family = c.req.query("family");

    if (!family) {
      return c.json({ error: "Parametro 'family' mancante" }, 400);
    }

    const storageList = await prisma.component.findMany({
      where: {
        category: { name: "STORAGE" },
        family: { name: family }
      },
      orderBy: { price: "asc" }
    });

    return c.json(storageList);
  } catch (error) {
    console.error("❌ Errore STORAGE Notebook:", error);
    return c.json({ error: "Errore interno" }, 500);
  }
});

/* ============================================================
   STORAGE COMPATIBILE DESKTOP
   ============================================================ */
app.get("/storage/desktop", async (c) => {
  console.log("📦 STORAGE NOTEBOOK/GENERIC ENDPOINT ATTIVO");

  const motherboardId = Number(c.req.query("motherboardId"));
  if (!motherboardId) {
    return c.json({ error: "Missing motherboardId" }, 400);
  }

  const motherboard = await prisma.component.findUnique({
    where: { id: motherboardId }
  });

  if (!motherboard) return c.json({ error: "Motherboard not found" }, 404);

  const mbSpecs = motherboard.specs as any;

  const supportedInterfaces = mbSpecs.storageInterface || [];
  const supportedFormFactors = mbSpecs.storageFormFactor || [];

  const storageList = await prisma.component.findMany({
    where: { category: { name: "STORAGE" } }
  });

  const filtered = storageList.filter((s) => {
    const sSpecs = s.specs as any;

    const interfaceOk = supportedInterfaces.includes(sSpecs.interface);
    const formFactorOk = supportedFormFactors.includes(sSpecs.formFactor);

    return interfaceOk && formFactorOk;
  });

  return c.json(filtered);
});

/* ============================================================
   PSU COMPATIBILE
   ============================================================ */
app.get("/psu", async (c) => {
  const cpuId = Number(c.req.query("cpuId"));
  const gpuId = Number(c.req.query("gpuId"));
  const motherboardId = Number(c.req.query("motherboardId"));

  if (!cpuId || !gpuId || !motherboardId) {
    return c.json({ error: "Missing cpuId, gpuId or motherboardId" }, 400);
  }

  const cpu = await prisma.component.findUnique({ where: { id: cpuId } });
  if (!cpu) return c.json({ error: "CPU not found" }, 404);

  const gpu = await prisma.component.findUnique({ where: { id: gpuId } });
  if (!gpu) return c.json({ error: "GPU not found" }, 404);

  const cpuSpecs = cpu.specs as any;
  const gpuSpecs = gpu.specs as any;

  const cpuTdp = parseInt(cpuSpecs.tdp) || 0;
  const gpuTdp = parseInt(gpuSpecs.tdp) || 0;
  const totalTdp = cpuTdp + gpuTdp;

  const requiredWattage = Math.round(totalTdp * 1.3);

  const psuList = await prisma.component.findMany({
    where: { category: { name: "PSU" } }
  });

  const filtered = psuList.filter((psu) => {
    const p = psu.specs as any;
    return parseInt(p.wattage) >= requiredWattage;
  });

  return c.json(filtered);
});

// ⭐ LISTA NOTEBOOK DISPONIBILI
app.get("/notebook", async (c) => {
  console.log("🔥 BACKEND CARICATO CON QUESTO FILE");

  const notebooks = [
    {
      id: 1,
      name: "Lenovo IdeaPad 3",
      brand: "Lenovo",
      price: 499.99
    },
    {
      id: 2,
      name: "HP Pavilion 15",
      brand: "HP",
      price: 599.99
    },
    {
      id: 3,
      name: "ASUS VivoBook 15",
      brand: "ASUS",
      price: 549.99
    },
    {
      id: 4,
      name: "Acer Aspire 5",
      brand: "Acer",
      price: 529.99
    },
    {
      id: 5,
      name: "MSI Modern 14",
      brand: "MSI",
      price: 649.99
    }
  ];

  return c.json(notebooks);
});

export default app;
