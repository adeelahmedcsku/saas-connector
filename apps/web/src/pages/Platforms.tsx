import React, { useMemo, useState } from "react";
import { PLATFORMS, Platform } from "../lib/platformRegistry";
import ConnectModal from "../components/ConnectModal";

export default function Platforms() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Platform|null>(null);

  const filtered = useMemo(() =>
    PLATFORMS.filter(p => p.name.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0"><i className="bi bi-grid-3x3-gap me-2 text-warning"></i>Platforms</h2>
        <div className="d-flex gap-2">
          <input className="form-control" placeholder="Search platforms..." style={{maxWidth: 320}}
                 value={query} onChange={e => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="row g-4">
        {filtered.map(p => (
          <div key={p.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="platform-card">
              <div className="text-center">
                <div className="mb-2" style={{fontSize:14, fontWeight:600}}>{p.name}</div>
              </div>
              <div className="text-center">
                <button className="btn connect-btn" onClick={() => setSelected(p)}>
                  <i className="bi bi-plug me-1"></i>Connect
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && <ConnectModal platform={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
