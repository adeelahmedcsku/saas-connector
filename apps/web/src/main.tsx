// import React from "react";
// import { createRoot } from "react-dom/client";
// import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
// import Dashboard from "./pages/Dashboard";
// import Platforms from "./pages/Platforms";
// import Connections from "./pages/Connections";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import "./style/style.css";
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap-icons/font/bootstrap-icons.css';
// // Custom CSS (styles below)
// import './style/Style.css';

// function Sidebar() {
//   const nav = useNavigate();
//   return (
//     <div className="sidebar p-3">
//       <div className="nav flex-column mt-4">
//         <a className="nav-link" onClick={() => nav("/dashboard")}><i className="bi bi-speedometer2 me-2"></i>Dashboard</a>
//         <a className="nav-link" onClick={() => nav("/platforms")}><i className="bi bi-grid-3x3-gap me-2"></i>Platforms</a>
//       <a className="nav-link" onClick={() => nav("/connections")}><i className="bi bi-link-45deg me-2"></i>Connections</a>
//       </div>
//     </div>
//   );
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <nav className="navbar navbar-expand-lg sticky-top">
//         <div className="container-fluid">
//           <a className="navbar-brand" href="#"><i className="bi bi-shop me-2"></i>E-Commerce Platform Manager</a>
//         </div>
//       </nav>
//       <div className="container-fluid">
//         <div className="row">
//           <div className="col-md-2 d-none d-md-block"><Sidebar/></div>
//           <div className="col-md-10 p-4">
//             <Routes>
//               <Route path="/" element={<Navigate to="/dashboard" replace />}/>
//               <Route path="/dashboard" element={<Dashboard/>}/>
//               <Route path="/platforms" element={<Platforms />} />
//               <Route path="/connections" element={<Connections/>}/>
//             </Routes>
//           </div>
//         </div>
//       </div>
//     </BrowserRouter>
//   );
// }

// createRoot(document.getElementById("root")!).render(<App />);
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

// Bootstrap & Icons (installed via npm)
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Custom CSS (styles below)
import "./style/style.css";

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
