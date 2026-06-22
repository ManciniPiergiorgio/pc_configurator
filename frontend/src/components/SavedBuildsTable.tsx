import { useEffect, useState } from "react";

export function SavedBuildsTable() {
  const [builds, setBuilds] = useState([]);
  const [sortMode, setSortMode] = useState<"price" | "date">("price");

  function loadBuilds() {
    fetch("http://localhost:3001/builds")
      .then((res) => res.json())
      .then((data) => {
        let sorted = [...data];

        if (sortMode === "price") {
          // Prezzo crescente
          sorted.sort((a, b) => a.totalPrice - b.totalPrice);
        } else {
          // Data: più recente → più vecchia
          sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }

        setBuilds(sorted);
      });
  }

  useEffect(() => {
    loadBuilds();
  }, [sortMode]);

  async function deleteBuild(id: number) {
    if (!confirm("Sei sicuro di voler eliminare questa configurazione?"))
      return;

    await fetch(`http://localhost:3001/builds/${id}`, {
      method: "DELETE"
    });

    loadBuilds();
  }

  return (
    <div>
      <h2>Configurazioni salvate</h2>

      {/* 🔥 Pulsanti ordinamento */}
      <div style={{ marginBottom: "1rem" }}>
        <button
          onClick={() => setSortMode("price")}
          style={{
            marginRight: "10px",
            padding: "6px 12px",
            backgroundColor: sortMode === "price" ? "#007bff" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Ordina per prezzo
        </button>

        <button
          onClick={() => setSortMode("date")}
          style={{
            padding: "6px 12px",
            backgroundColor: sortMode === "date" ? "#007bff" : "#ccc",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer"
          }}
        >
          Ordina per data
        </button>
      </div>

      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          border: "2px solid black"
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid black", padding: "8px" }}>Nome</th>
            <th style={{ border: "1px solid black", padding: "8px" }}>Data</th>
            <th style={{ border: "1px solid black", padding: "8px" }}>
              Prezzo totale
            </th>
            <th style={{ border: "1px solid black", padding: "8px" }}>
              Componenti
            </th>
            <th style={{ border: "1px solid black", padding: "8px" }}>
              Azioni
            </th>
          </tr>
        </thead>

        <tbody>
          {builds.map((build) => (
            <tr key={build.id}>
              <td style={{ border: "1px solid black", padding: "8px" }}>
                {build.name}
              </td>

              <td style={{ border: "1px solid black", padding: "8px" }}>
                {new Date(build.createdAt).toLocaleString("it-IT")}
              </td>

              <td style={{ border: "1px solid black", padding: "8px" }}>
                {build.totalPrice.toFixed(2)} €
              </td>

              <td style={{ border: "1px solid black", padding: "8px" }}>
                <ul style={{ margin: 0, paddingLeft: "1.2rem" }}>
                  {build.items.map((item) => (
                    <li key={item.id}>
                      {item.component.name} — {item.component.price} €
                    </li>
                  ))}
                </ul>
              </td>

              <td style={{ border: "1px solid black", padding: "8px" }}>
                <button
                  onClick={() => deleteBuild(build.id)}
                  style={{
                    backgroundColor: "red",
                    color: "white",
                    padding: "6px 10px",
                    border: "none",
                    cursor: "pointer",
                    borderRadius: "4px"
                  }}
                >
                  Elimina
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
