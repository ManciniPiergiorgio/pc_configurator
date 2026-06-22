import { useState, useEffect } from "react";
import { PcFamilySelector } from "./components/PcFamilySelector";
import { CpuSelector } from "./components/CpuSelector";
import MotherboardSelector from "./components/MotherboardSelector";
import RamSelector from "./components/RamSelector";
import GpuSelector from "./components/GpuSelector";
import StorageSelector from "./components/StorageSelector";
import PsuSelector from "./components/PsuSelector";
import CaseSelector from "./components/CaseSelector";

import type { PcFamily } from "./api/pcfamily";
import type { CPU } from "./api/cpu";
import type { PCComponent } from "./api/component";
import type { Storage, PSU } from "./api/types";

import { SavedBuildsTable } from "./components/SavedBuildsTable";
import { PartialSummary } from "./components/PartialSummary";
import { NotebookFlow } from "./components/NotebookFlow";
import NotebookSelector from "./components/NotebookSelector";

import "./app.css";

function Sidebar({
  onNewConfig,
  onShowSaved
}: {
  onNewConfig: () => void;
  onShowSaved: () => void;
}) {
  return (
    <div className="sidebar">
      <button onClick={onShowSaved}>Mostra configurazioni salvate</button>
      <button onClick={onNewConfig}>Nuova configurazione</button>
    </div>
  );
}

function App() {
  // Stati Desktop
  const [selectedFamily, setSelectedFamily] = useState<PcFamily | null>(null);
  const [selectedCpu, setSelectedCpu] = useState<CPU | null>(null);
  const [selectedMotherboard, setSelectedMotherboard] =
    useState<PCComponent | null>(null);
  const [selectedRam, setSelectedRam] = useState<PCComponent | null>(null);
  const [selectedGpu, setSelectedGpu] = useState<PCComponent | null>(null);
  const [selectedStorage, setSelectedStorage] = useState<Storage | null>(null);
  const [selectedPsu, setSelectedPsu] = useState<PSU | null>(null);
  const [selectedCase, setSelectedCase] = useState<PCComponent | null>(null);

  // Stato Notebook (tipo largo per non bloccarci)
  const [selectedNotebook, setSelectedNotebook] = useState<any | null>(null);

  // Stato configurazioni salvate
  const [showSaved, setShowSaved] = useState(false);
  const [familyId, setFamilyId] = useState<number | null>(null);

  // Quando cambi famiglia, azzera il notebook
  useEffect(() => {
    setSelectedNotebook(null);
  }, [selectedFamily]);

  // Reset totale
  function resetAll() {
    setSelectedFamily(null);
    setFamilyId(null); // ⭐ NECESSARIO
    setSelectedCpu(null);
    setSelectedMotherboard(null);
    setSelectedRam(null);
    setSelectedGpu(null);
    setSelectedStorage(null);
    setSelectedPsu(null);
    setSelectedCase(null);
    setSelectedNotebook(null);
  }

  // Totale (Desktop + eventuale Notebook)
  const totalPrice =
    (selectedNotebook?.price ?? 0) +
    (selectedCpu?.price ?? 0) +
    (selectedMotherboard?.price ?? 0) +
    (selectedRam?.price ?? 0) +
    (selectedGpu?.price ?? 0) +
    (selectedStorage?.price ?? 0) +
    (selectedPsu?.price ?? 0) +
    (selectedCase?.price ?? 0);

  // Salvataggio (per ora pensato per Desktop)
  async function saveBuild() {
    if (
      !selectedFamily ||
      !selectedCpu ||
      !selectedMotherboard ||
      !selectedRam ||
      !selectedGpu ||
      !selectedStorage ||
      !selectedPsu ||
      !selectedCase
    ) {
      alert("Configurazione incompleta");
      return;
    }

    const componentIds = [
      selectedCpu.id,
      selectedMotherboard.id,
      selectedRam.id,
      selectedGpu.id,
      selectedStorage.id,
      selectedPsu.id,
      selectedCase.id
    ];

    const payload = {
      name: "Build di Piergiorgio",
      familyId: selectedFamily.id,
      totalPrice,
      componentIds
    };

    await fetch("http://localhost:3001/builds", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    alert("Configurazione salvata!");
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>PC Configurator</h1>

      <div className="app-layout">
        <Sidebar
          onNewConfig={() => {
            resetAll();
            setShowSaved(false);
          }}
          onShowSaved={() => setShowSaved(true)}
        />

        {/* Riepilogo parziale (solo quando non guardi i salvati) */}
        {!showSaved && (
          <div>
            <PartialSummary
              family={selectedFamily?.name}
              cpu={selectedCpu?.name}
              motherboard={selectedMotherboard?.name}
              ram={selectedRam?.name}
              gpu={selectedGpu?.name}
              storage={selectedStorage?.name}
              psu={selectedPsu?.name}
              caseName={selectedCase?.name}
            />
          </div>
        )}

        {/* Tabella configurazioni salvate */}
        {showSaved && (
          <div style={{ gridColumn: "2 / span 2" }}>
            <button onClick={() => setShowSaved(false)}>
              Torna al configuratore
            </button>
            <SavedBuildsTable />
          </div>
        )}

        {/* Area principale flussi */}
        {!showSaved && (
          <div>
            {/* STEP 1 — Famiglia */}
            {!selectedFamily && (
              <PcFamilySelector
                onSelect={(fam) => {
                  setSelectedFamily(fam);
                  setFamilyId(fam.id);
                }}
              />
            )}

            {/* NOTEBOOK: STEP 2 — Selettore Notebook */}
            {familyId === 2 && !selectedNotebook && (
              <NotebookSelector onSelect={setSelectedNotebook} />
            )}

            {/* NOTEBOOK: STEP 3 — Flusso Notebook */}
            {familyId === 2 && selectedNotebook && (
              <NotebookFlow
                familyId={selectedFamily?.id ?? 0}
                notebook={selectedNotebook}
                saveBuild={saveBuild}
              />
            )}

            {/* DESKTOP: mostrato SOLO se la famiglia è Desktop */}
            {familyId === 1 && selectedFamily?.id === 1 && (
              <>
                {/* STEP 2 — CPU */}
                {!selectedCpu && (
                  <CpuSelector
                    familyId={selectedFamily?.id ?? 0}
                    onSelect={setSelectedCpu}
                  />
                )}

                {/* STEP 3 — Motherboard */}
                {selectedCpu && !selectedMotherboard && (
                  <MotherboardSelector
                    cpuId={selectedCpu.id}
                    onSelect={setSelectedMotherboard}
                  />
                )}

                {/* STEP 4 — RAM */}
                {selectedMotherboard && !selectedRam && (
                  <RamSelector
                    motherboardId={selectedMotherboard.id}
                    onSelect={setSelectedRam}
                  />
                )}

                {/* STEP 5 — GPU */}
                {selectedRam && !selectedGpu && (
                  <GpuSelector
                    motherboardId={selectedMotherboard.id}
                    onSelect={setSelectedGpu}
                  />
                )}

                {/* STEP 6 — Storage */}
                {selectedGpu && !selectedStorage && (
                  <StorageSelector
                    motherboardId={selectedMotherboard.id}
                    onSelect={setSelectedStorage}
                  />
                )}

                {/* STEP 7 — PSU */}
                {selectedStorage && !selectedPsu && (
                  <PsuSelector
                    cpuId={selectedCpu?.id ?? 0}
                    gpuId={selectedGpu?.id ?? 0}
                    motherboardId={selectedMotherboard?.id ?? 0}
                    onSelect={setSelectedPsu}
                  />
                )}

                {/* STEP 8 — Case */}
                {selectedPsu && !selectedCase && (
                  <CaseSelector onSelect={setSelectedCase} />
                )}

                {/* STEP 9 — Riepilogo finale Desktop */}
                {selectedCase && (
                  <div>
                    <h2>Componenti selezionati</h2>
                    <p>
                      <strong>Famiglia:</strong> {selectedFamily?.name ?? ""}
                    </p>

                    <p>
                      <strong>CPU:</strong> {selectedCpu?.name ?? ""}
                    </p>
                    <p>
                      <strong>Motherboard:</strong>{" "}
                      {selectedMotherboard?.name ?? ""}
                    </p>
                    <p>
                      <strong>RAM:</strong> {selectedRam?.name ?? ""}
                    </p>
                    <p>
                      <strong>GPU:</strong> {selectedGpu?.name ?? ""}
                    </p>
                    <p>
                      <strong>Storage:</strong> {selectedStorage?.name ?? ""}
                    </p>
                    <p>
                      <strong>PSU:</strong> {selectedPsu?.name ?? ""}
                    </p>
                    <p>
                      <strong>Case:</strong> {selectedCase?.name ?? ""}
                    </p>

                    <h3>Prezzo totale</h3>
                    <p>
                      <strong>{totalPrice} €</strong>
                    </p>

                    <button onClick={saveBuild}>Salva configurazione</button>

                    <h3>Modifica componenti</h3>

                    <button onClick={() => setSelectedCase(null)}>
                      Cambia Case
                    </button>

                    <button
                      onClick={() => {
                        setSelectedPsu(null);
                        setSelectedCase(null);
                      }}
                    >
                      Cambia PSU
                    </button>

                    <button
                      onClick={() => {
                        setSelectedStorage(null);
                        setSelectedPsu(null);
                        setSelectedCase(null);
                      }}
                    >
                      Cambia Storage
                    </button>

                    <button
                      onClick={() => {
                        setSelectedGpu(null);
                        setSelectedStorage(null);
                        setSelectedPsu(null);
                        setSelectedCase(null);
                      }}
                    >
                      Cambia GPU
                    </button>

                    <button
                      onClick={() => {
                        setSelectedRam(null);
                        setSelectedGpu(null);
                        setSelectedStorage(null);
                        setSelectedPsu(null);
                        setSelectedCase(null);
                      }}
                    >
                      Cambia RAM
                    </button>

                    <button
                      onClick={() => {
                        setSelectedMotherboard(null);
                        setSelectedRam(null);
                        setSelectedGpu(null);
                        setSelectedStorage(null);
                        setSelectedPsu(null);
                        setSelectedCase(null);
                      }}
                    >
                      Cambia Motherboard
                    </button>

                    <button
                      onClick={() => {
                        setSelectedCpu(null);
                        setSelectedMotherboard(null);
                        setSelectedRam(null);
                        setSelectedGpu(null);
                        setSelectedStorage(null);
                        setSelectedPsu(null);
                        setSelectedCase(null);
                      }}
                    >
                      Cambia CPU
                    </button>

                    <button onClick={resetAll}>Cambia famiglia</button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
