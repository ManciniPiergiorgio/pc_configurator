import { useEffect, useState } from "react";
import { getCompatibleGpu } from "../api/gpu";
import type { GPU } from "../api/types";

// ✅ IMPORTA LA CARD COMPATTA
import { ComponentCardCompact } from "./ComponentCardCompact";

interface Props {
  motherboardId: number;
  onSelect: (gpu: GPU) => void;
}

export default function GpuSelector({ motherboardId, onSelect }: Props) {
  const [gpuList, setGpuList] = useState<GPU[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!motherboardId) return;

    getCompatibleGpu(motherboardId)
      .then((data) => {
        setGpuList(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [motherboardId]);

  if (loading) return <p>Caricamento GPU compatibili...</p>;

  return (
    <div>
      <h2>Scegli la scheda video compatibile</h2>

      {gpuList.length === 0 && <p>Nessuna GPU compatibile trovata.</p>}

      {gpuList.map((gpu) => (
        <ComponentCardCompact
          key={gpu.id}
          title={gpu.name}
          specs={[`${gpu.specs.vram} VRAM`, `PCIe ${gpu.specs.pciVersion}`]}
          price={gpu.price}
          onSelect={() => onSelect(gpu)}
        />
      ))}
    </div>
  );
}
