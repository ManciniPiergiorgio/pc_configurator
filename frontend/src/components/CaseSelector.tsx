import { useEffect, useState } from "react";
import { getCases } from "../api/case";
import type { Component } from "../api/component";

// Usa la card compatta IDENTICA allo storage
import { ComponentCardCompact } from "./ComponentCardCompact";

interface Props {
  onSelect: (pcCase: Component) => void;
}

export default function CaseSelector({ onSelect }: Props) {
  const [cases, setCases] = useState<Component[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getCases()
      .then((data) => {
        setCases(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Errore nel caricamento dei case.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Caricamento case...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Seleziona il Case</h2>

      {cases.length === 0 && <p>Nessun case trovato.</p>}

      {cases.map((c) => (
        <ComponentCardCompact
          key={c.id}
          title={c.name}
          specs={[c.specs.formFactor]}
          price={c.price}
          onSelect={() => onSelect(c)}
        />
      ))}
    </div>
  );
}
