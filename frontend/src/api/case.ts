import type { PCComponent } from "./component";

export async function getCases(): Promise<PCComponent[]> {
  const res = await fetch("http://localhost:3001/components/case");
  if (!res.ok) {
    throw new Error("Errore nel caricamento dei case");
  }
  return res.json();
}
