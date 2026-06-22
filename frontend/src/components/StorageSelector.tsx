import { useEffect, useState } from "react";
import { getCompatibleStorage } from "../api/storage";
import type { Storage } from "../api/types";

// ✅ IMPORTA LA CARD COMPATTA
import { ComponentCardCompact } from "./ComponentCardCompact";

interface Props {
  motherboardId: number;
  onSelect: (storage: Storage) => void;
}

export default function StorageSelector({ motherboardId, onSelect }: Props) {
  const [storageList, setStorageList] = useState<Storage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    getCompatibleStorage(motherboardId)
      .then((data) => {
        if (!Array.isArray(data)) {
          setError(data.error);
          setLoading(false);
          return;
        }
        setStorageList(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Errore nel caricamento dello storage.");
        setLoading(false);
      });
  }, [motherboardId]);

  if (loading) {
    return <p>Caricamento storage compatibili...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div>
      <h2>Seleziona lo Storage</h2>

      {storageList.length === 0 && (
        <p>Nessuno storage compatibile trovato per questa motherboard.</p>
      )}

      {storageList.map((s) => (
        <ComponentCardCompact
          key={s.id}
          title={s.name}
          specs={[
            `${s.specs.capacity}`,
            s.specs.type,
            s.specs.interface,
            s.specs.formFactor
          ]}
          price={s.price}
          onSelect={() => onSelect(s)}
        />
      ))}
    </div>
  );
}
