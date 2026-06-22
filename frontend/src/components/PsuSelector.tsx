import { useEffect, useState } from "react";
import { getCompatiblePsu } from "../api/psu";
import type { PSU } from "../api/types";

// ✅ IMPORTA LA CARD COMPATTA
import { ComponentCardCompact } from "./ComponentCardCompact";

interface Props {
  cpuId: number;
  gpuId: number;
  motherboardId: number;
  onSelect: (psu: PSU) => void;
}

export default function PsuSelector({
  cpuId,
  gpuId,
  motherboardId,
  onSelect
}: Props) {
  const [psuList, setPsuList] = useState<PSU[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getCompatiblePsu(cpuId, gpuId, motherboardId)
      .then((data) => {
        if (!Array.isArray(data)) {
          setError(data.error);
          setLoading(false);
          return;
        }
        setPsuList(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Errore nel caricamento della PSU.");
        setLoading(false);
      });
  }, [cpuId, gpuId, motherboardId]);

  if (loading) return <p>Caricamento PSU compatibili...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Seleziona l'Alimentatore (PSU)</h2>

      {psuList.length === 0 && <p>Nessuna PSU compatibile trovata.</p>}

      {psuList.map((p) => (
        <ComponentCardCompact
          key={p.id}
          title={p.name}
          specs={[
            `${p.specs.wattage}`,
            p.specs.formFactor,
            p.specs.connector,
            p.specs.efficiency
          ]}
          price={p.price}
          onSelect={() => onSelect(p)}
        />
      ))}
    </div>
  );
}
