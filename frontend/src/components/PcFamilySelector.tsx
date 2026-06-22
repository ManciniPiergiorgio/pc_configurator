import { useEffect, useState } from "react";
import { fetchPcFamilies } from "../api/pcfamily";
import type { PCFamily } from "../api/pcfamily";

// ✅ IMPORTA LA CARD COMPATTA
import { ComponentCardCompact } from "./ComponentCardCompact";

type Props = {
  onSelect: (family: PCFamily) => void;
};

export function PcFamilySelector({ onSelect }: Props) {
  const [families, setFamilies] = useState<PCFamily[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPcFamilies()
      .then((data) => {
        setFamilies(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Errore");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Caricamento famiglie...</p>;
  if (error) return <p>Errore: {error}</p>;

  return (
    <div>
      <h2>Scegli la famiglia di PC</h2>

      {families.map((family) => (
        <ComponentCardCompact
          key={family.id}
          title={family.name}
          specs={[]} // Nessuna specifica aggiuntiva
          price={0} // Non mostriamo prezzo → lo gestiamo sotto
          onSelect={() => onSelect(family)}
        />
      ))}
    </div>
  );
}
