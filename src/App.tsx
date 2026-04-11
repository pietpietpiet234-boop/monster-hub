import React from 'react';
import { Routes, Route, NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShieldAlert,
  TrendingUp,
  BarChart2,
  UserCircle,
  Zap,
} from 'lucide-react';
import Dashboard    from './pages/Dashboard';
import IntelCore    from './pages/IntelCore';
import GrowthEngine from './pages/GrowthEngine';
import Auth         from './pages/Auth';
import './index.css';

const NAV = [
  { to: '/',          label: 'Dashboard',      icon: LayoutDashboard, end: true },
  { to: '/osint',     label: 'Intel Core',     icon: ShieldAlert },
  { to: '/growth',    label: 'Growth Engine',  icon: TrendingUp },
  { to: '/auth',      label: 'Identity Gate',  icon: UserCircle },
];

const PAGE_TITLES: Record<string, string> = {
  '/':           'Command Center',
  '/osint':      'OSINT Intelligence Core',
  '/growth':     'Growth Engine',
  '/analytics':  'Analytics Radar',
  '/auth':       'Identity Gate',
};

export default function App() {
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] ?? 'MonsterHub';

  return (
    <div className="app-shell">
      {/* ── Sidebar ─────────────────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-mark">
            <div className="logo-icon">M</div>
            <span className="logo-text">MonsterHub</span>
          </div>
          <div className="logo-sub">Trinity Protocol v3.0</div>
        </div>

        <nav className="sidebar-nav">
          <span className="nav-section-label">Navigation</span>
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="system-status">
            <span className="live-dot" />
            <span>All Systems Operational</span>
          </div>
        </div>
      </aside>

      {/* ── Main ────────────────────────────────────── */}
      <div className="main">
        <header className="topbar">
          <span className="topbar-title">{title}</span>
          <div className="topbar-actions">
            <span className="topbar-badge">
              <Zap size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
              Live
            </span>
          </div>
        </header>

        <main className="page-content">
          <Routes>
            <Route path="/"           element={<Dashboard />} />
            <Route path="/osint"      element={<IntelCore />} />
            <Route path="/growth"     element={<GrowthEngine />} />
            <Route path="/auth"       element={<Auth />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
