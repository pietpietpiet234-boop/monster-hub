import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import { ShieldAlert, TrendingUp, UserCircle, Skull } from 'lucide-react';
import IntelCore from './pages/IntelCore';
import GrowthEngine from './pages/GrowthEngine';
import Auth from './pages/Auth';

function App() {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h1><span className="title-gradient">Monster</span>Hub</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>Trinity Protocol v2.0</p>
        </div>
        
        <nav className="sidebar-nav">
          <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end>
            <ShieldAlert /> OSINT Core
          </NavLink>
          <NavLink to="/growth" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <TrendingUp /> Growth Engine
          </NavLink>
          <NavLink to="/auth" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <UserCircle /> Authenticate
          </NavLink>
        </nav>

        <div style={{ marginTop: 'auto', padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
           <Skull size={20} color="var(--secondary)" />
           <span style={{ fontSize: '0.85rem' }}>System Operational</span>
        </div>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<IntelCore />} />
          <Route path="/growth" element={<GrowthEngine />} />
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
