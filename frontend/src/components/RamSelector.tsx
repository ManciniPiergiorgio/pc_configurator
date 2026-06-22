import { useEffect, useState } from "react";

// ✅ IMPORTA LA CARD COMPATTA
import { ComponentCardCompact } from "./ComponentCardCompact";

interface Specs {
  type: string; // DDR4 / DDR5
  speed: number; // MHz
  capacity: number; // GB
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
  motherboardId: number;
  onSelect: (ram: Component) => void;
}

export default function RamSelector({ motherboardId, onSelect }: Props) {
  const [ramList, setRamList] = useState<Component[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        // ⭐ ENDPOINT CORRETTO PER DESKTOP
        const url = `http://localhost:3001/components/ram/desktop?motherboardId=${motherboardId}`;
        const res = await fetch(url);

        if (!res.ok) {
          console.error("Errore backend:", await res.text());
          return;
        }

        const data = await res.json();

        if (Array.isArray(data)) {
          setRamList(data);
        } else {
          setRamList([]);
        }
      } catch (err) {
        console.error("Errore caricamento RAM:", err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [motherboardId]);

  if (loading) return <p>Caricamento RAM compatibile...</p>;

  return (
    <div>
      <h2>Scegli la memoria RAM compatibile</h2>

      {ramList.length === 0 && <p>Nessuna RAM compatibile trovata.</p>}

      {ramList.map((ram) => (
        <ComponentCardCompact
          key={ram.id}
          title={ram.name}
          specs={[
            `${ram.specs.capacity}GB`,
            `${ram.specs.speed}MHz`,
            ram.specs.type
          ]}
          price={ram.price}
          onSelect={() => onSelect(ram)}
        />
      ))}
    </div>
  );
}
