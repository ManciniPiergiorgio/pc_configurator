export async function getCompatibleStorage(
  motherboardId: number
): Promise<Storage[] | { error: string }> {
  const res = await fetch(
    `http://localhost:3001/components/storage/desktop?motherboardId=${motherboardId}`
  );

  if (!res.ok) {
    return { error: "Errore nel recupero dello storage" };
  }

  return res.json();
}
