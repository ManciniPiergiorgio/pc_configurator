import type { PSU } from "./types";

export async function getCompatiblePsu(
  cpuId: number,
  gpuId: number,
  motherboardId: number
): Promise<PSU[] | { error: string }> {
  const res = await fetch(
    `http://localhost:3001/components/psu?cpuId=${cpuId}&gpuId=${gpuId}&motherboardId=${motherboardId}`
  );

  if (!res.ok) {
    return { error: "Errore nel recupero della PSU" };
  }

  return res.json();
}
