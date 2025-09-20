import React, { useEffect, useState } from 'react';
import { api } from '../lib/api';
import StatsCard from '../components/StatsCard';

export default function Dashboard() {
  const [connected, setConnected] = useState<number>(0);
  const [lastSync, setLastSync] = useState<string>('Never');

  useEffect(() => {
    api.get('/api/connections').then(r => setConnected((r.data || []).length)).catch(()=>{});
  }, []);

  async function syncAll() {
    try {
      await api.post('/api/sync/all');
      setLastSync(new Date().toLocaleString());
    } catch (e) {
      alert('Failed to start sync. Check API console.');
    }
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0"><i className="bi bi-speedometer2 me-2 text-warning"></i>Dashboard</h2>
        <button className="btn btn-primary" onClick={syncAll}>
          <i className="bi bi-arrow-repeat me-2"></i>Sync All
        </button>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <StatsCard icon={<i className="bi bi-shop"></i>} label="Connected Platforms" value={connected} />
        </div>
        <div className="col-md-3">
          <StatsCard icon={<i className="bi bi-cart3"></i>} label="Total Orders" value="0" />
        </div>
        <div className="col-md-3">
          <StatsCard icon={<i className="bi bi-currency-euro"></i>} label="Total Revenue" value="€0" />
        </div>
        <div className="col-md-3">
          <div className="stats-card">
            <div className="d-flex align-items-center">
              <div className="stats-icon"><i className="bi bi-clock"></i></div>
              <div className="ms-3">
                <h6 className="text-muted mb-0">Last Sync</h6>
                <h6 className="mb-0">{lastSync}</h6>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* You can drop a small recent-orders list here later */}
    </>
  );
}
