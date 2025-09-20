import React, { useMemo, useState } from 'react';

type OrderRow = {
  id: string; platform: string; customer: string; amount: number; status: string; date: string; shipping: string;
};

export default function OrdersTable({ rows }: { rows: OrderRow[] }) {
  const [q, setQ] = useState('');
  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return rows.filter(r =>
      r.id.toLowerCase().includes(s) ||
      r.platform.toLowerCase().includes(s) ||
      r.customer.toLowerCase().includes(s) ||
      r.status.toLowerCase().includes(s)
    );
  }, [rows, q]);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <input className="form-control" style={{maxWidth: 320}} placeholder="Search orders..."
               value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th><input type="checkbox" /></th>
              <th>Order ID</th><th>Platform</th><th>Customer</th><th>Products</th><th>Amount</th><th>Status</th><th>Date</th><th>Shipping</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id}>
                <td><input type="checkbox" /></td>
                <td>{r.id}</td>
                <td>{r.platform}</td>
                <td>{r.customer}</td>
                <td>—</td>
                <td>€{r.amount.toFixed(2)}</td>
                <td><span className="badge bg-secondary">{r.status}</span></td>
                <td>{r.date}</td>
                <td>{r.shipping}</td>
                <td><button className="btn btn-sm btn-outline-primary">View</button></td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={10} className="text-center text-muted py-4">No orders yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
