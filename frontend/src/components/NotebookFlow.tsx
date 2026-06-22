import React, { useEffect, useState } from "react";

interface Notebook {
  id: number;
  name: string;
  brand: string;
  price: number;
}

interface Component {
  id: number;
  name: string;
  price: number;
}

interface NotebookFlowProps {
  familyId: number;
  notebook: Notebook;
}

export const NotebookFlow: React.FC<NotebookFlowProps> = ({
  familyId,
  notebook
}) => {
  const [ramOptions, setRamOptions] = useState<Component[]>([]);
  const [storageOptions, setStorageOptions] = useState<Component[]>([]);

  const [selectedRam, setSelectedRam] = useState<Component | null>(null);
  const [selectedStorage, setSelectedStorage] = useState<Component | null>(
    null
  );

  useEffect(() => {
    fetch(`http://localhost:3001/ram?family=Notebook`)
      .then((res) => res.json())
      .then((data) => setRamOptions(Array.isArray(data) ? data : []));
  }, []);

  useEffect(() => {
    fetch(`http://localhost:3001/storage?family=Notebook`)
      .then((res) => res.json())
      .then((data) => setStorageOptions(Array.isArray(data) ? data : []));
  }, []);

  // STEP 1 — RAM
  if (!selectedRam) {
    return (
      <div className="selector-box">
        <h2>Seleziona RAM</h2>

        {ramOptions.map((ram) => (
          <div
            key={ram.id}
            className="component-row"
            onClick={() => setSelectedRam(ram)}
          >
            <div className="component-text">
              <strong>{ram.name}</strong>
              <br />
              Prezzo: {ram.price} €
            </div>
          </div>
        ))}
      </div>
    );
  }

  // STEP 2 — Storage
  if (!selectedStorage) {
    return (
      <div className="selector-box">
        <h2>Seleziona Storage</h2>

        {storageOptions.map((st) => (
          <div
            key={st.id}
            className="component-row"
            onClick={() => setSelectedStorage(st)}
          >
            <div className="component-text">
              <strong>{st.name}</strong>
              <br />
              Prezzo: {st.price} €
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Riepilogo
  const total = notebook.price + selectedRam.price + selectedStorage.price;

  const handleSave = async () => {
    const build = {
      familyId,
      totalPrice: total,
      componentIds: [notebook.id, selectedRam.id, selectedStorage.id]
    };

    const res = await fetch("http://localhost:3001/builds", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(build)
    });

    const data = await res.json();

    if (data.success) {
      alert("Configurazione Notebook salvata con successo!");
    } else {
      alert("Errore nel salvataggio della configurazione.");
    }
  };

  return (
    <div className="selector-box">
      <h2>Riepilogo Notebook</h2>

      <div className="component-row">
        <div className="component-text">
          <strong>Notebook:</strong> {notebook.brand} {notebook.name} —{" "}
          {notebook.price} €
        </div>
      </div>

      <div className="component-row">
        <div className="component-text">
          <strong>RAM:</strong> {selectedRam.name} — {selectedRam.price} €
        </div>
      </div>

      <div className="component-row">
        <div className="component-text">
          <strong>Storage:</strong> {selectedStorage.name} —{" "}
          {selectedStorage.price} €
        </div>
      </div>

      <h3>Totale: {total} €</h3>

      <button className="component-btn" onClick={handleSave}>
        Salva configurazione
      </button>
    </div>
  );
};
