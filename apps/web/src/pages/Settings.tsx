import React from 'react';
export default function Settings() {
  return (
    <>
      <h2 className="mb-4"><i className="bi bi-gear me-2 text-warning"></i>Settings</h2>
      <div className="card"><div className="card-body">
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label">Default Currency</label>
            <select className="form-select">
              <option>EUR</option><option>USD</option><option>GBP</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label">Sync Frequency</label>
            <select className="form-select">
              <option value="5">Every 5 minutes</option>
              <option value="15">Every 15 minutes</option>
              <option value="30">Every 30 minutes</option>
              <option value="60">Every hour</option>
            </select>
          </div>
          <div className="col-md-4 d-flex align-items-end">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="auto-sync"/>
              <label className="form-check-label" htmlFor="auto-sync">Enable auto-sync</label>
            </div>
          </div>
        </div>
      </div></div>
    </>
  );
}
