import React, { useState } from 'react';
import {
  Gamepad2, Coins, Trophy, Flame, Star, Zap,
  ChevronRight, TrendingUp, Users,
} from 'lucide-react';

const GAMES = [
  { name: 'Cyberpunk Spins',   provider: 'PG SLOT',  rtp: '97.5%', hot: true,  color: '#00f0ff', bg: 'linear-gradient(135deg, rgba(0,240,255,0.15), rgba(112,0,255,0.1))' },
  { name: 'Neon Dreams',       provider: 'JOKER',    rtp: '96.8%', hot: false, color: '#ff003c', bg: 'linear-gradient(135deg, rgba(255,0,60,0.12), rgba(112,0,255,0.08))' },
  { name: 'Crypto Heist',      provider: 'PG SLOT',  rtp: '98.2%', hot: true,  color: '#ffaa00', bg: 'linear-gradient(135deg, rgba(255,170,0,0.12), rgba(255,0,60,0.08))' },
  { name: 'Matrix Wilds',      provider: 'SLOTXO',   rtp: '95.9%', hot: false, color: '#00ff88', bg: 'linear-gradient(135deg, rgba(0,255,136,0.1), rgba(0,240,255,0.08))' },
  { name: 'Dragon Protocol',   provider: 'PP PLAY',  rtp: '96.5%', hot: true,  color: '#7000ff', bg: 'linear-gradient(135deg, rgba(112,0,255,0.15), rgba(255,0,60,0.08))' },
  { name: 'Quantum Reels',     provider: 'PRAGMATIC',rtp: '97.1%', hot: false, color: '#00f0ff', bg: 'linear-gradient(135deg, rgba(0,240,255,0.1), transparent)' },
  { name: 'Ghost Jackpot',     provider: 'HABANERO', rtp: '96.0%', hot: false, color: '#ff003c', bg: 'linear-gradient(135deg, rgba(255,0,60,0.1), transparent)' },
  { name: 'Neon Syndicate',    provider: 'BOOONGO',  rtp: '97.8%', hot: true,  color: '#ffaa00', bg: 'linear-gradient(135deg, rgba(255,170,0,0.1), transparent)' },
];

const STATS = [
  { label: 'Active Games',       value: '1,204',  icon: Gamepad2, color: 'cyan' },
  { label: 'Fast Withdrawals',   value: 'Auto',   icon: Coins,    color: 'green' },
  { label: 'Daily Jackpot',      value: '$12.4K', icon: Trophy,   color: 'gold' },
  { label: 'Active Players',     value: '6,891',  icon: Users,    color: 'purple' },
];

export default function CasinoNexus() {
  const [filter, setFilter] = useState<'all' | 'hot'>('all');
  const visible = filter === 'hot' ? GAMES.filter(g => g.hot) : GAMES;

  return (
    <div>
      {/* Hero */}
      <div className="page-hero animate-up">
        <div className="flex-between">
          <div>
            <h2 className="heading-xl gradient-text">Arcade Nexus</h2>
            <p className="muted mt-sm">High-yield gaming · Seamless API integration · Direct from source</p>
          </div>
          {/* Wallet badge */}
          <div className="card card-primary" style={{ padding: '0.85rem 1.25rem', textAlign: 'right' }}>
            <div className="small muted" style={{ textTransform: 'uppercase', letterSpacing: 1, fontSize: '0.65rem', marginBottom: 4 }}>
              Wallet Balance
            </div>
            <div style={{ fontFamily: 'Orbitron', fontSize: '1.5rem', fontWeight: 900, color: 'var(--primary)' }}>
              $4,206.90
            </div>
            <button className="btn btn-primary btn-sm mt-sm">Deposit</button>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid-4 mb-xl animate-up delay-1">
        {STATS.map((s, i) => (
          <div key={i} className={`stat-card ${s.color}`}>
            <div className={`stat-icon ${s.color}`}>
              <s.icon size={20} />
            </div>
            <div>
              <div className={`stat-value ${s.color}`} style={{ fontSize: '1.6rem' }}>{s.value}</div>
              <div className="stat-label mt-sm">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* VIP Progress */}
      <div className="card card-gold mb-xl animate-up delay-2">
        <div className="flex-between mb-md">
          <div className="section-title">
            <Star size={16} style={{ color: 'var(--gold)' }} />
            VIP Status — Level 3
          </div>
          <span className="badge badge-gold">
            <TrendingUp size={10} />
            70% to Level 4
          </span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: '70%', background: 'linear-gradient(90deg, var(--gold), #ff8800)' }} />
        </div>
        <div className="flex-between mt-sm">
          <span className="small muted">$2,100 wagered</span>
          <span className="small muted">$3,000 target</span>
        </div>
      </div>

      {/* Game Grid Header */}
      <div className="section-header animate-up delay-3">
        <div className="section-title">
          <Flame size={16} style={{ color: 'var(--secondary)' }} />
          {filter === 'hot' ? 'Hot Games' : 'All Games'} ({visible.length})
        </div>
        <div className="flex gap-sm">
          <button
            className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`btn btn-sm ${filter === 'hot' ? 'btn-secondary' : 'btn-ghost'}`}
            onClick={() => setFilter('hot')}
          >
            <Flame size={13} /> Hot
          </button>
        </div>
      </div>

      {/* Games Grid */}
      <div className="grid-4 animate-up delay-3">
        {visible.map((game, i) => (
          <div key={i} className="game-card" style={{ animationDelay: `${i * 30}ms` }}>
            {game.hot && (
              <span
                className="badge badge-red"
                style={{ position: 'absolute', top: 10, right: 10, zIndex: 10 }}
              >
                <Flame size={9} /> HOT
              </span>
            )}

            {/* Thumb */}
            <div className="game-card-thumb" style={{ background: game.bg }}>
              <Gamepad2 size={52} style={{ color: game.color, opacity: 0.6 }} />
              <div className="game-card-overlay">
                <button className="btn btn-primary btn-sm">
                  <Zap size={13} /> Play Now
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="game-card-body">
              <div style={{ fontFamily: 'Orbitron', fontSize: '0.9rem', fontWeight: 700, marginBottom: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {game.name}
              </div>
              <div className="flex-between" style={{ fontSize: '0.78rem' }}>
                <span className="muted">{game.provider}</span>
                <span style={{ color: game.color, fontWeight: 700 }}>RTP {game.rtp}</span>
              </div>
              <button className="btn btn-ghost btn-sm w-full mt-sm" style={{ fontSize: '0.75rem' }}>
                View Details <ChevronRight size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
