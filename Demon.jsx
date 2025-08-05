import { useState } from "react";

export default function Demon() {
  const [clients, setClients] = useState([
    { id: 1, name: "AB Blåbär", orgnr: "556123-4567" },
    { id: 2, name: "Kalles Städservice", orgnr: "750101-1234" },
    { id: 3, name: "Redovisning & Co", orgnr: "969696-7890" },
  ]);

  const [selectedClient, setSelectedClient] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const [entry, setEntry] = useState({ date: "", description: "", debit: "", credit: "" });

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) setInvoice(file);
  };

  const handleCreateEntry = () => {
    alert("Verifikation skapad: " + JSON.stringify(entry));
    setEntry({ date: "", description: "", debit: "", credit: "" });
  };

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <div style={{ flex: "1 1 300px", border: "1px solid #ccc", borderRadius: "8px", padding: "15px" }}>
        <h2>Klienter</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {clients.map((client) => (
            <li key={client.id} style={{ marginBottom: "10px" }}>
              <button
                onClick={() => setSelectedClient(client)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "4px",
                  border: "1px solid #0070f3",
                  backgroundColor: selectedClient?.id === client.id ? "#0070f3" : "white",
                  color: selectedClient?.id === client.id ? "white" : "#0070f3",
                  cursor: "pointer",
                  width: "100%",
                  textAlign: "left"
                }}
              >
                {client.name}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {selectedClient && (
        <div style={{ flex: "2 1 500px", border: "1px solid #ccc", borderRadius: "8px", padding: "15px" }}>
          <h2>{selectedClient.name}</h2>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontWeight: "bold" }}>Ladda upp faktura (PDF):</label><br />
            <input type="file" accept="application/pdf" onChange={handleUpload} />
            {invoice && <p>Uppladdad: {invoice.name}</p>}
          </div>

          <div>
            <label style={{ fontWeight: "bold" }}>Skapa verifikation:</label><br />
            <input
              type="text"
              placeholder="Datum"
              value={entry.date}
              onChange={(e) => setEntry({ ...entry, date: e.target.value })}
              style={{ width: "100%", marginBottom: "8px", padding: "6px" }}
            />
            <textarea
              placeholder="Beskrivning"
              value={entry.description}
              onChange={(e) => setEntry({ ...entry, description: e.target.value })}
              style={{ width: "100%", marginBottom: "8px", padding: "6px" }}
            />
            <input
              type="text"
              placeholder="Debet (konto och belopp)"
              value={entry.debit}
              onChange={(e) => setEntry({ ...entry, debit: e.target.value })}
              style={{ width: "100%", marginBottom: "8px", padding: "6px" }}
            />
            <input
              type="text"
              placeholder="Kredit (konto och belopp)"
              value={entry.credit}
              onChange={(e) => setEntry({ ...entry, credit: e.target.value })}
              style={{ width: "100%", marginBottom: "8px", padding: "6px" }}
            />
            <button
              onClick={handleCreateEntry}
              style={{
                padding: "10px 15px",
                backgroundColor: "#0070f3",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                marginTop: "10px"
              }}
            >
              Spara verifikation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}