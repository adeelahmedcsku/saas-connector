import React from 'react';
import OrdersTable from '../components/OrdersTable';

export default function Orders() {
  const rows = []; // TODO: fetch /api/orders when your API exposes it
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0"><i className="bi bi-cart3 me-2 text-warning"></i>Orders Management</h2>
        <div className="d-flex gap-2">
          <button className="btn btn-success"><i className="bi bi-download me-2"></i>Export</button>
          <button className="btn btn-primary"><i className="bi bi-arrow-repeat me-2"></i>Refresh</button>
        </div>
      </div>
      <OrdersTable rows={rows as any[]} />
    </>
  );
}
