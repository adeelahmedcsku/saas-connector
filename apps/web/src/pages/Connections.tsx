import { useEffect, useState } from "react";
import { api } from "../lib/api";

export default function Connections() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => { api.get("/api/connections").then(r => setRows(r.data)); }, []);

  async function start(id: string) {
    await api.post("/api/sync/start", { connectionId: id }); // LLM path by default
    alert("Sync started for " + id);
  }

  return (
    <>
      <h2 className="mb-3">Connections</h2>
      <div className="table-responsive">
        <table className="table table-striped">
          <thead><tr><th>Name</th><th>Platform</th><th>Actions</th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td>{r.platformId}</td>
                <td>
                  <button className="btn btn-sm btn-primary" onClick={() => start(r.id)}>
                    Start Sync
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
