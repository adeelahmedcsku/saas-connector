import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const item = (to:string, icon:string, label:string) => (
    <NavLink to={to} className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
      <i className={`bi ${icon} me-2`}></i>{label}
    </NavLink>
  );
  return (
    <div className="col-md-2 sidebar">
      <div className="nav flex-column mt-4">
        {item('/', 'bi-speedometer2', 'Dashboard')}
        {item('/platforms', 'bi-grid-3x3-gap', 'Platforms')}
        {item('/connections', 'bi-link-45deg', 'Connections')} 
        {item('/orders', 'bi-cart3', 'Orders')}
        {item('/settings', 'bi-gear', 'Settings')}
        {item('/analytics', 'bi-graph-up', 'Analytics')}
            

      </div>
    </div>
  );
}
