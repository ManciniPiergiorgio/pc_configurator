import { useEffect, useState } from "react";
import type { CPU } from "../api/cpu";

// ✅ IMPORTA LA CARD COMPATTA
import { ComponentCardCompact } from "./ComponentCardCompact";

type Props = {
  familyId: number;
  onSelect: (cpu: CPU) => void;
};

export function CpuSelector({ familyId, onSelect }: Props) {
  const [cpus, setCpus] = useState<CPU[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`http://localhost:3001/cpu?familyId=${familyId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Errore nel caricamento CPU");
        return res.json();
      })
      .then((data) => {
        setCpus(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [familyId]);

  if (loading) return <p>Caricamento CPU...</p>;
  if (error) return <p>Errore: {error}</p>;

  if (cpus.length === 0) {
    return <h2>Nessuna CPU compatibile trovata</h2>;
  }

  return (
    <div>
      <h2>Scegli il processore</h2>

      {cpus.map((cpu) => (
        <ComponentCardCompact
          key={cpu.id}
          title={cpu.name}
          specs={[`${cpu.specs.cores} core`, `${cpu.specs.baseClock} GHz`]}
          price={cpu.price}
          onSelect={() => onSelect(cpu)}
        />
      ))}
    </div>
  );
}
