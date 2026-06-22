export async function getCompatibleGpu(motherboardId: number) {
  const res = await fetch(
    `http://localhost:3001/components/gpu?motherboardId=${motherboardId}`
  );
  return res.json();
}
