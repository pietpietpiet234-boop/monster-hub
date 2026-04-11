import React, { useState, useEffect } from 'react';
import {
  BarChart2, TrendingUp, Heart, PlayCircle, MessageCircle,
  Zap, ArrowUpRight, ArrowDownRight, Globe, RefreshCw,
  Radio, DollarSign,
} from 'lucide-react';

/* ── Fake data ─────────────────────────────────────── */
const WEEKLY_REVENUE = [320, 480, 390, 620, 540, 810, 740];
const WEEK_LABELS    = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const PLATFORMS = [
  { name: 'Instagram', icon: Heart,          color: '#E1306C', orders: 4210, revenue: 10525, pct: 42 },
  { name: 'TikTok',    icon: Zap,            color: '#00f0ff', orders: 3140, revenue: 5236,  pct: 31 },
  { name: 'YouTube',   icon: PlayCircle,     color: '#FF0000', orders: 1680, revenue: 8240,  pct: 17 },
  { name: 'Twitter',   icon: MessageCircle,  color: '#1DA1F2', orders: 980,  revenue: 3920,  pct: 10 },
];

const TOP_SERVICES = [
  { name: 'Instagram Followers', count: 2142, revenue: '$5,355', delta: '+12%',  up: true },
  { name: 'TikTok Views',        count: 1893, revenue: '$947',   delta: '+28%',  up: true },
  { name: 'YouTube Subscribers', count: 412,  revenue: '$4,944', delta: '+5%',   up: true },
  { name: 'Instagram Likes',     count: 3011, revenue: '$3,011', delta: '-3%',   up: false },
  { name: 'Twitter Followers',   count: 688,  revenue: '$3,096', delta: '+19%',  up: true },
  { name: 'Spotify Plays',       count: 5400, revenue: '$324',   delta: '+44%',  up: true },
];

/* 7×24 heat grid (0–100 intensity) */
const HEAT: number[][] = Array.from({ length: 7 }, (_, d) =>
  Array.from({ length: 24 }, (_, h) => {
    const base = [30,20,15,10,8,12,25,50,70,80,85,82,75,78,80,82,85,88,82,70,55,45,38,32][h];
    const dayMod = [1, 0.85, 0.9, 1, 1.1, 1.3, 1.2][d];
    return Math.min(100, Math.round(base * dayMod + Math.random() * 10));
  })
);
const HEAT_DAYS  = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HEAT_HOURS = ['12a','2a','4a','6a','8a','10a','12p','2p','4p','6p','8p','10p'];

function heatColor(v: number) {
  if (v < 20)  return 'rgba(0,240,255,0.06)';
  if (v < 40)  return 'rgba(112,0,255,0.25)';
  if (v < 60)  return 'rgba(112,0,255,0.5)';
  if (v < 80)  return 'rgba(0,240,255,0.55)';
  return 'rgba(0,240,255,0.85)';
}

/* ── Bar Chart ─────────────────────────────────────── */
function BarChart({ data, labels }: { data: number[]; labels: string[] }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 100); return () => clearTimeout(t); }, []);
  const max = Math.max(...data);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 160, padding: '0 4px' }}>
      {data.map((v, i) => {
        const pct = (v / max) * 100;
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'Orbitron' }}>${v}</span>
            <div style={{ width: '100%', borderRadius: '6px 6px 0 0', position: 'relative', overflow: 'hidden', background: 'rgba(255,255,255,0.05)' }}>
              <div
                style={{
                  height: animated ? `${pct * 1.4}px` : '0px',
                  width: '100%',
                  background: 'linear-gradient(180deg, var(--primary), var(--accent))',
                  borderRadius: '6px 6px 0 0',
                  boxShadow: '0 0 12px rgba(0,240,255,0.4)',
                  transition: `height 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i * 60}ms`,
                  minHeight: 4,
                }}
              />
            </div>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{labels[i]}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ── Donut chart segment ──────────────────────── */
function DonutChart({ platforms }: { platforms: typeof PLATFORMS }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 200); return () => clearTimeout(t); }, []);
  const r = 60, cx = 80, cy = 80, stroke = 14;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={160} height={160} viewBox="0 0 160 160">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth={stroke} />
      {platforms.map((p, i) => {
        const dash = animated ? (p.pct / 100) * circ : 0;
        const gap  = circ - dash;
        const el = (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={p.color}
            strokeWidth={stroke}
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-offset}
            strokeLinecap="round"
            style={{ transition: `stroke-dasharray 1s ease ${i * 150}ms`, filter: `drop-shadow(0 0 4px ${p.color})` }}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        );
        offset += (p.pct / 100) * circ;
        return el;
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" fill="var(--text)" fontSize="14" fontFamily="Orbitron" fontWeight="700">100%</text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="var(--text-muted)" fontSize="9">Coverage</text>
    </svg>
  );
}

/* ── Main Component ────────────────────────────────── */
export default function Analytics() {
  const [refreshing, setRefreshing] = useState(false);
  const refresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1200); };

  const totalRevenue = PLATFORMS.reduce((s, p) => s + p.revenue, 0);
  const totalOrders  = PLATFORMS.reduce((s, p) => s + p.orders, 0);

  return (
    <div>
      {/* Hero */}
      <div className="page-hero animate-up">
        <div className="flex-between">
          <div>
            <h2 className="heading-xl gradient-text">Analytics Radar</h2>
            <p className="muted mt-sm">Platform performance · Revenue trends · Order intelligence</p>
          </div>
          <div className="flex gap-sm">
            <span className="badge badge-cyan"><Radio size={11} /> Live Data</span>
            <button className="btn btn-ghost btn-sm" onClick={refresh}>
              <RefreshCw size={13} style={{ animation: refreshing ? 'spin 0.8s linear infinite' : 'none' }} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid-4 mb-xl animate-up delay-1">
        {[
          { label: 'Total Revenue',   value: `$${totalRevenue.toLocaleString()}`, delta: '+18%', up: true,  color: 'green',  icon: DollarSign },
          { label: 'Total Orders',    value: totalOrders.toLocaleString(),         delta: '+12%', up: true,  color: 'cyan',   icon: BarChart2 },
          { label: 'Avg Order Value', value: `$${(totalRevenue / totalOrders).toFixed(2)}`, delta: '+5%', up: true, color: 'purple', icon: TrendingUp },
          { label: 'Active Networks', value: '4',                                  delta: 'Stable', up: true, color: 'gold',  icon: Globe },
        ].map((k, i) => (
          <div key={i} className={`stat-card ${k.color}`}>
            <div className="flex-between">
              <div className={`stat-icon ${k.color}`}><k.icon size={18} /></div>
              <span className={`small ${k.up ? 'stat-delta' : 'danger-text'}`}>
                {k.up ? '↑' : '↓'} {k.delta}
              </span>
            </div>
            <div>
              <div className={`stat-value ${k.color}`} style={{ fontSize: '1.7rem' }}>{k.value}</div>
              <div className="stat-label mt-sm">{k.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid-2 gap-xl mb-xl animate-up delay-2">

        {/* Weekly Revenue Bar Chart */}
        <div className="card">
          <div className="section-header mb-lg">
            <span className="section-title">
              <BarChart2 size={15} style={{ color: 'var(--primary)' }} />
              Weekly Revenue
            </span>
            <span className="badge badge-green">This Week</span>
          </div>
          <BarChart data={WEEKLY_REVENUE} labels={WEEK_LABELS} />
          <div className="flex-between mt-lg" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <span>Total: <strong style={{ color: 'var(--primary)' }}>${WEEKLY_REVENUE.reduce((a,b) => a+b,0).toLocaleString()}</strong></span>
            <span>Peak: <strong style={{ color: 'var(--green)' }}>${Math.max(...WEEKLY_REVENUE)}</strong> (Sat)</span>
          </div>
        </div>

        {/* Platform Breakdown Donut */}
        <div className="card">
          <div className="section-header mb-lg">
            <span className="section-title">
              <Globe size={15} style={{ color: 'var(--accent)' }} />
              Platform Breakdown
            </span>
          </div>
          <div className="flex gap-xl" style={{ alignItems: 'center' }}>
            <DonutChart platforms={PLATFORMS} />
            <div className="flex-col gap-sm" style={{ flex: 1 }}>
              {PLATFORMS.map((p, i) => (
                <div key={i} className="flex-between" style={{ fontSize: '0.82rem' }}>
                  <div className="flex gap-sm" style={{ alignItems: 'center' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: p.color, boxShadow: `0 0 6px ${p.color}`, flexShrink: 0 }} />
                    <span>{p.name}</span>
                  </div>
                  <div className="flex gap-md">
                    <span className="muted">{p.orders.toLocaleString()}</span>
                    <span style={{ color: p.color, fontWeight: 600, minWidth: 36, textAlign: 'right' }}>{p.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Order Heatmap */}
      <div className="card mb-xl animate-up delay-3">
        <div className="section-header mb-lg">
          <span className="section-title">
            <Radio size={15} style={{ color: 'var(--secondary)' }} />
            Order Volume Heatmap — 24h × 7 Days
          </span>
          <span className="badge badge-purple">Global Time</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          {/* Hour labels */}
          <div style={{ display: 'grid', gridTemplateColumns: '36px repeat(24, 1fr)', gap: 3, marginBottom: 3 }}>
            <div />
            {Array.from({ length: 24 }, (_, h) => (
              <div key={h} style={{ fontSize: '0.55rem', color: 'var(--text-faint)', textAlign: 'center', fontFamily: 'Orbitron' }}>
                {h % 2 === 0 ? HEAT_HOURS[h / 2] : ''}
              </div>
            ))}
          </div>

          {HEAT.map((row, d) => (
            <div key={d} style={{ display: 'grid', gridTemplateColumns: '36px repeat(24, 1fr)', gap: 3, marginBottom: 3 }}>
              <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', fontFamily: 'Orbitron' }}>
                {HEAT_DAYS[d]}
              </div>
              {row.map((v, h) => (
                <div
                  key={h}
                  title={`${HEAT_DAYS[d]} ${h}:00 — ${v} orders`}
                  style={{
                    height: 22,
                    borderRadius: 4,
                    background: heatColor(v),
                    transition: 'transform 0.15s, box-shadow 0.15s',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    (e.target as HTMLDivElement).style.transform = 'scale(1.3)';
                    (e.target as HTMLDivElement).style.zIndex = '10';
                  }}
                  onMouseLeave={e => {
                    (e.target as HTMLDivElement).style.transform = 'scale(1)';
                    (e.target as HTMLDivElement).style.zIndex = '1';
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex gap-md mt-lg" style={{ alignItems: 'center', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
          <span>Low</span>
          {['rgba(0,240,255,0.06)','rgba(112,0,255,0.25)','rgba(112,0,255,0.5)','rgba(0,240,255,0.55)','rgba(0,240,255,0.85)'].map((c, i) => (
            <div key={i} style={{ width: 18, height: 18, borderRadius: 4, background: c }} />
          ))}
          <span>High</span>
        </div>
      </div>

      {/* Top Services Table */}
      <div className="card animate-up delay-4">
        <div className="section-header mb-lg">
          <span className="section-title">
            <TrendingUp size={15} style={{ color: 'var(--gold)' }} />
            Top Performing Services
          </span>
          <span className="badge badge-gold">Last 30 Days</span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Service</th>
                <th>Orders</th>
                <th>Revenue</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              {TOP_SERVICES.map((s, i) => (
                <tr key={i}>
                  <td style={{ color: 'var(--text-muted)', fontFamily: 'Orbitron', fontSize: '0.75rem' }}>
                    {String(i + 1).padStart(2, '0')}
                  </td>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{s.count.toLocaleString()}</td>
                  <td className="neon-text" style={{ fontWeight: 700 }}>{s.revenue}</td>
                  <td>
                    <span className={`badge ${s.up ? 'badge-green' : 'badge-red'}`}>
                      {s.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                      {s.delta}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
