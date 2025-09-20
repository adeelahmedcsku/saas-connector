import React, { ReactNode } from 'react';

export default function StatsCard({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
  return (
    <div className="stats-card">
      <div className="d-flex align-items-center">
        <div className="stats-icon">{icon}</div>
        <div className="ms-3">
          <h6 className="text-muted mb-0">{label}</h6>
          <h3 className="mb-0">{value}</h3>
        </div>
      </div>
    </div>
  );
}
