import React, { useState } from "react";
import { Platform } from "../lib/platformRegistry";

import { api } from "../lib/api";
export default function ConnectModal({ platform, onClose }:{platform:Platform; onClose:()=>void}) {
  const [values, setValues] = useState<Record<string,string>>({});
  const [name, setName] = useState(`${platform.name} Connection`);
  const [saving, setSaving] = useState(false);

  const onChange = (k:string,v:string)=> setValues(prev=>({...prev,[k]:v}));

  async function save() {
    setSaving(true);
    await api.post("/api/connections", { platformId: platform.id, name, settings: values });
    setSaving(false);
    onClose();
  }

  return (
    <div className="modal show d-block" role="dialog">
      <div className="modal-dialog modal-lg"><div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title"><i className="bi bi-plug me-2"></i>Connect {platform.name}</h5>
          <button className="btn-close" onClick={onClose}></button>
        </div>
        <div className="modal-body">
          <div className="mb-3">
            <label className="form-label">Connection Name</label>
            <input className="form-control" value={name} onChange={e=>setName(e.target.value)} />
          </div>

          {platform.fields.map(f => (
            <div key={f.key} className="mb-3">
              <label className="form-label">{f.label}{f.required && " *"}</label>
              {f.type==="select" ? (
                <select className="form-select" required={f.required}
                        value={values[f.key]||f.options?.[0]||""}
                        onChange={e=>onChange(f.key,e.target.value)}>
                  {(f.options||[]).map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input className="form-control" required={f.required}
                       type={f.type==="password"?"password":"text"}
                       placeholder={f.placeholder}
                       value={values[f.key]||""}
                       onChange={e=>onChange(f.key,e.target.value)} />
              )}
            </div>
          ))}

          {/* Shopify helper: show example */}
          {platform.id==="shopify" && (
            <div className="alert alert-secondary mt-3">
              Example:
              <pre className="mb-0">
SHOPIFY_SHOP=acme-shop.myshopify.com
SHOPIFY_TOKEN=shpat_xxx
SHOPIFY_API_VERSION=2024-10
              </pre>
            </div>
          )}
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline-dark" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={saving} onClick={save}>
            {saving ? "Saving..." : (<><i className="bi bi-check2 me-1"></i>Save</>)}
          </button>
        </div>
      </div></div>
    </div>
  );
}
