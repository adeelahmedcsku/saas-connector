import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Platforms from './pages/Platforms';
import Orders from './pages/Orders';
import Settings from './pages/Settings';
import Analytics from './pages/Analytics';
import Connections from './pages/Connections';

export default function App() {
  return (
    <>
      <Header />
      <div className="container-fluid">
        <div className="row">
          <Sidebar />
          <div className="col-md-10 content-wrapper">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/platforms" element={<Platforms />} />
              <Route path="/connections" element={<Connections />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </div>
        </div>
      </div>
    </>
  );
}
