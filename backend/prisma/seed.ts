import { PrismaClient } from "@prisma/client";
import fs from "fs";
import path from "path";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Avvio seed del database...");

  // 1️⃣ CREA CATEGORIE
  const categoriesData = [
    { name: "CPU", description: "Processori Intel e AMD" },
    { name: "GPU", description: "Schede video" },
    { name: "RAM", description: "Memorie RAM" },
    { name: "PSU", description: "Alimentatori" },
    { name: "CASE", description: "Case PC" },
    { name: "MOTHERBOARD", description: "Schede madri Intel e AMD" },
    { name: "STORAGE", description: "SSD e HDD" }
  ];

  await prisma.componentCategory.createMany({ data: categoriesData });
  console.log("✔ Categorie create");

  // 2️⃣ CREA FAMIGLIE
  const familiesData = [
    { name: "Desktop", description: "Configurazioni PC fisse" },
    { name: "Notebook", description: "Portatili" },
    { name: "Workstation", description: "PC professionali" }
  ];

  await prisma.pCFamily.createMany({ data: familiesData });
  console.log("✔ Famiglie create");

  // 3️⃣ CARICA CATEGORIE E FAMIGLIE DAL DB
  const categories = await prisma.componentCategory.findMany();
  const families = await prisma.pCFamily.findMany();

  // 4️⃣ CARICA TUTTI I JSON DALLA CARTELLA /data
  const dataDir = path.join(__dirname, "data");
  const files = fs.readdirSync(dataDir).filter((f) => f.endsWith(".json"));

  for (const file of files) {
    console.log(`📄 Importazione file: ${file}`);

    const raw = fs.readFileSync(path.join(dataDir, file), "utf-8");
    const items = JSON.parse(raw);

    const components = items.map((item: any) => {
      const category = categories.find((c) => c.name === item.category);
      const family = families.find((f) => f.name === item.family);

      if (!category || !family) {
        throw new Error(`Categoria o famiglia non trovata per: ${item.name}`);
      }

      return {
        name: item.name,
        brand: item.brand,
        price: item.price,
        specs: item.specs,
        categoryId: category.id,
        familyId: family.id
      };
    });

    await prisma.component.createMany({ data: components });
    console.log(`✔ Importate ${components.length} righe da ${file}`);
  }

  console.log("🌱 Seed completato con successo!");
}

main()
  .catch((e) => {
    console.error("❌ Errore durante il seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
