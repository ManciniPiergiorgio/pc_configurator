import { useEffect, useState } from "react";

// IMPORTA LA CARD COMPATTA
import { ComponentCardCompact } from "./ComponentCardCompact";

interface Specs {
  chipset: string;
  formFactor: string;
  socket: string;
  [key: string]: string | number | boolean | null;
}

interface Component {
  id: number;
  name: string;
  brand: string;
  price: number;
  specs: Specs;
}

interface Props {
  cpuId: number;
  onSelect: (motherboard: Component) => void;
}

export default function MotherboardSelector({ cpuId, onSelect }: Props) {
  const [motherboards, setMotherboards] = useState<Component[]>([]);
  const [loading, setLoading] = useState(true);

  // Manteniamo il tuo flag per evitare doppio click
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const url = `http://localhost:3001/components/motherboards?cpuId=${cpuId}`;
        const res = await fetch(url);

        if (!res.ok) {
          console.error("Errore backend:", await res.text());
          return;
        }

        const data = await res.json();
        setMotherboards(data);
      } catch (err) {
        console.error("Errore caricamento motherboard:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [cpuId]);

  if (loading) return <p>Caricamento motherboard...</p>;

  // Se hai già cliccato una volta → placeholder
  if (selected) {
    return <p>Caricamento RAM...</p>;
  }

  return (
    <div>
      <h2>Scegli la scheda madre compatibile</h2>

      {motherboards.length === 0 && (
        <p>Nessuna motherboard compatibile trovata.</p>
      )}

      {motherboards.map((mobo) => (
        <ComponentCardCompact
          key={mobo.id}
          title={mobo.name}
          specs={[mobo.specs.chipset, mobo.specs.formFactor, mobo.specs.socket]}
          price={mobo.price}
          onSelect={() => {
            setSelected(true);
            onSelect(mobo);
          }}
        />
      ))}
    </div>
  );
}
