import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard, TrendingUp, ShieldAlert, Gamepad2,
  Bitcoin, Activity, Users, DollarSign, Zap, ArrowUpRight,
  Clock, CheckCircle2, XCircle, Loader2,
} from 'lucide-react';

/* ── Stat counter hook ─────────────────────────────── */
function useCounter(target: number, duration = 1400, start = true) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf: number;
    const startTime = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(ease * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return val;
}

/* ── Animated Stat Card ──────────────────────────────── */
function StatCard({
  label, value, prefix = '', suffix = '',
  color, icon: Icon, delta, delay = 0,
}: {
  label: string; value: number; prefix?: string; suffix?: string;
  color: string; icon: React.ElementType; delta?: string; delay?: number;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), delay); return () => clearTimeout(t); }, [delay]);
  const count = useCounter(value, 1400, mounted);

  return (
    <div className={`stat-card ${color} animate-up`} style={{ animationDelay: `${delay}ms`, opacity: 0 }}>
      <div className="flex-between">
        <div className={`stat-icon ${color}`}>
          <Icon size={20} />
        </div>
        {delta && <span className="stat-delta">↑ {delta}</span>}
      </div>
      <div>
        <div className={`stat-value ${color}`}>
          {prefix}{count.toLocaleString()}{suffix}
        </div>
        <div className="stat-label mt-sm">{label}</div>
      </div>
    </div>
  );
}

/* ── Fake recent-activity data ───────────────────────── */
const ACTIVITY = [
  { id: 7812, type: 'order',   desc: 'Instagram Followers × 5,000',   status: 'delivered', time: '2m ago',  amount: '$12.50' },
  { id: 7811, type: 'scan',    desc: 'OSINT scan — target@gmail.com',  status: 'complete',  time: '5m ago',  amount: null },
  { id: 7810, type: 'payment', desc: 'BTC confirmed — 0.00021 BTC',    status: 'paid',      time: '11m ago', amount: '$12.50' },
  { id: 7809, type: 'order',   desc: 'TikTok Views × 10,000',          status: 'pending',   time: '18m ago', amount: '$5.00' },
  { id: 7808, type: 'order',   desc: 'YouTube Subscribers × 500',      status: 'delivered', time: '24m ago', amount: '$6.00' },
  { id: 7807, type: 'scan',    desc: 'OSINT scan — test@proton.me',    status: 'complete',  time: '30m ago', amount: null },
  { id: 7806, type: 'payment', desc: 'BTC confirmed — 0.00009 BTC',    status: 'paid',      time: '41m ago', amount: '$5.00' },
];

const STATUS_CONFIG: Record<string, { label: string; cls: string; icon: React.ElementType }> = {
  delivered: { label: 'Delivered', cls: 'badge-green',  icon: CheckCircle2 },
  complete:  { label: 'Complete',  cls: 'badge-cyan',   icon: CheckCircle2 },
  paid:      { label: 'Paid',      cls: 'badge-gold',   icon: Bitcoin },
  pending:   { label: 'Pending',   cls: 'badge-purple', icon: Loader2 },
  failed:    { label: 'Failed',    cls: 'badge-red',    icon: XCircle },
};

/* ── Services quick-stat ─────────────────────────────── */
const SERVICES = [
  { name: 'Instagram Followers', orders: 142, revenue: '$355' },
  { name: 'TikTok Views',        orders: 98,  revenue: '$49' },
  { name: 'YouTube Subscribers', orders: 41,  revenue: '$492' },
  { name: 'Instagram Likes',     orders: 213, revenue: '$213' },
];

export default function Dashboard() {
  return (
    <div>
      {/* ── Hero ──────────────────────────────────────── */}
      <div className="page-hero animate-up">
        <div className="flex-between mb-md">
          <div>
            <h2 className="heading-xl gradient-text">Command Center</h2>
            <p className="muted mt-sm">Real-time overview — Trinity Protocol v3.0</p>
          </div>
          <div className="flex gap-sm">
            <span className="badge badge-green">
              <span className="live-dot" style={{ width: 6, height: 6 }} />
              Live
            </span>
            <span className="badge badge-cyan">Network OK</span>
          </div>
        </div>
      </div>

      {/* ── Stats Row ─────────────────────────────────── */}
      <div className="grid-5 mb-xl" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
        <StatCard label="Total Orders"   value={7812}    color="cyan"   icon={TrendingUp}   delta="12% today" delay={0}   />
        <StatCard label="Active Users"   value={1430}    color="purple" icon={Users}        delta="8 new"     delay={60}  />
        <StatCard label="Revenue USD"    value={42069}   prefix="$"     color="green"  icon={DollarSign}  delta="$840 today" delay={120} />
        <StatCard label="OSINT Scans"    value={3218}    color="gold"   icon={ShieldAlert}  delta="24 today"  delay={180} />
        <StatCard label="BTC Received"   value={214}     suffix=" tx"   color="red"    icon={Bitcoin}      delta="3 new"     delay={240} />
      </div>

      {/* ── Activity + Services ──────────────────────── */}
      <div className="grid-2 gap-xl">

        {/* Activity Feed */}
        <div className="card animate-up delay-3">
          <div className="section-header">
            <span className="section-title">
              <Activity size={16} style={{ color: 'var(--primary)' }} />
              Live Activity Feed
            </span>
            <span className="badge badge-green">
              <span className="live-dot" style={{ width: 6, height: 6 }} />
              Live
            </span>
          </div>

          <div className="flex-col gap-sm">
            {ACTIVITY.map((item, i) => {
              const sc = STATUS_CONFIG[item.status];
              return (
                <div
                  key={item.id}
                  className="order-row animate-up"
                  style={{ animationDelay: `${i * 40}ms`, opacity: 0, borderLeftColor: item.type === 'scan' ? 'var(--primary)' : item.type === 'payment' ? '#f7931a' : 'var(--accent)' }}
                >
                  <div className="flex-between mb-sm">
                    <span className="small muted" style={{ fontFamily: 'Orbitron', fontSize: '0.7rem' }}>
                      #{item.id}
                    </span>
                    <span className="small muted flex gap-xs">
                      <Clock size={11} /> {item.time}
                    </span>
                  </div>
                  <div className="flex-between">
                    <span className="small" style={{ fontWeight: 500 }}>{item.desc}</span>
                    <div className="flex gap-sm" style={{ alignItems: 'center' }}>
                      {item.amount && <span className="small neon-text">{item.amount}</span>}
                      <span className={`badge ${sc.cls}`}>
                        <sc.icon size={10} />
                        {sc.label}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div className="flex-col gap-lg">

          {/* Top Services */}
          <div className="card animate-up delay-4">
            <div className="section-header">
              <span className="section-title">
                <Zap size={16} style={{ color: 'var(--gold)' }} />
                Top Services Today
              </span>
            </div>
            <div className="flex-col gap-sm">
              {SERVICES.map((s, i) => (
                <div key={i} className="flex-between" style={{ padding: '0.65rem 0', borderBottom: '1px solid var(--border)' }}>
                  <span className="small" style={{ fontWeight: 500 }}>{s.name}</span>
                  <div className="flex gap-md" style={{ fontSize: '0.8rem' }}>
                    <span className="muted">{s.orders} orders</span>
                    <span className="neon-text">{s.revenue}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card card-primary animate-up delay-5">
            <div className="section-title mb-lg">
              <LayoutDashboard size={16} style={{ color: 'var(--primary)' }} />
              Quick Actions
            </div>
            <div className="grid-2 gap-sm">
              {[
                { label: 'New SMM Order',  href: '/growth', color: 'btn-primary' },
                { label: 'Run OSINT Scan', href: '/osint',  color: 'btn-ghost' },
                { label: 'Open Arcade',    href: '/casino', color: 'btn-ghost' },
                { label: 'My Account',     href: '/auth',   color: 'btn-ghost' },
              ].map((a, i) => (
                <a key={i} href={a.href} className={`btn ${a.color}`}>
                  <ArrowUpRight size={15} />
                  {a.label}
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
