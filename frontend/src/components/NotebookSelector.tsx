import React, { useEffect, useState } from "react";

interface Notebook {
  id: number;
  name: string;
  brand: string;
  price: number;
}

interface Props {
  onSelect: (notebook: Notebook) => void;
}

const NotebookSelector: React.FC<Props> = ({ onSelect }) => {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotebooks = async () => {
      try {
        const res = await fetch("http://localhost:3001/components/notebook");
        const data = await res.json();
        setNotebooks(data);
      } catch (error) {
        console.error("Errore nel fetch dei notebook:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotebooks();
  }, []);

  if (loading) return <p>Caricamento notebook...</p>;

  return (
    <div className="selector-box">
      <h2>Seleziona Notebook</h2>

      {notebooks.map((nb) => (
        <div key={nb.id} className="component-row" onClick={() => onSelect(nb)}>
          <div className="component-text">
            <strong>
              {nb.brand} {nb.name}
            </strong>
            <br />
            Prezzo base: {nb.price} €
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotebookSelector;
