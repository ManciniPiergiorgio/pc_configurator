export type PCFamily = {
  id: number;
  name: string;
  description?: string;
  allowedComponents?: string[];
};

const BASE_URL = "http://localhost:3001";

export async function fetchPcFamilies(): Promise<PCFamily[]> {
  const res = await fetch(`${BASE_URL}/pcfamily`);
  if (!res.ok) {
    throw new Error("Errore nel caricamento delle famiglie");
  }
  return res.json();
}
