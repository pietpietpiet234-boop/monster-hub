import React from 'react';
import { Gamepad2, Coins, Trophy, Flame } from 'lucide-react';

export default function CasinoAPI() {
  const games = [
    { name: 'Cyberpunk Spins', provider: 'PG SLOT', rtp: '97.5%', hot: true },
    { name: 'Neon Dreams', provider: 'JOKER', rtp: '96.8%', hot: false },
    { name: 'Crypto Heist', provider: 'PG SLOT', rtp: '98.2%', hot: true },
    { name: 'Matrix Wilds', provider: 'SLOTXO', rtp: '95.9%', hot: false },
  ];

  return (
    <div className="animate-slide">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 className="title-neon">Arcade / Casino Nexus</h2>
          <p>Seamless API integration for high-yield gaming. Direct from source.</p>
        </div>
        <div className="glass" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
           <div>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Wallet Balance</p>
             <p style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'Orbitron', color: 'var(--primary)' }}>$4,206.90</p>
           </div>
           <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Deposit</button>
        </div>
      </div>

      <div className="grid-4" style={{ marginBottom: '3rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Gamepad2 size={32} color="var(--primary)" />
          <div>
            <h4 style={{ fontSize: '1.5rem' }}>1,204</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Active Games</p>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Coins size={32} color="var(--secondary)" />
          <div>
            <h4 style={{ fontSize: '1.5rem' }}>Automated</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Fast Withdrawals</p>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <Trophy size={32} color="#ffaa00" />
          <div>
            <h4 style={{ fontSize: '1.5rem' }}>$12.4K</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Daily Jackpot</p>
          </div>
        </div>
        <div className="card" style={{ background: 'var(--primary)', color: 'var(--bg-dark)' }}>
          <h4 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>VIP Status</h4>
          <div style={{ background: 'rgba(0,0,0,0.2)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: '70%', background: 'var(--bg-dark)', height: '100%' }}></div>
          </div>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem', fontWeight: 600 }}>70% to Level 4</p>
        </div>
      </div>

      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Flame color="var(--secondary)" /> Trending Slots
      </h3>

      <div className="grid-4">
        {games.map((game, i) => (
          <div key={i} className="card" style={{ padding: '0', overflow: 'hidden', position: 'relative', cursor: 'pointer' }}>
            {game.hot && (
              <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'var(--secondary)', color: '#fff', fontSize: '0.7rem', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold', zIndex: 10 }}>
                HOT
              </div>
            )}
            <div style={{ height: '120px', background: 'var(--bg-dark)', display: 'flex', justifyContent: 'center', alignItems: 'center', borderBottom: '1px solid var(--border-color)' }}>
              <Gamepad2 size={48} color="rgba(255,255,255,0.1)" />
            </div>
            <div style={{ padding: '1rem' }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{game.name}</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                <span>{game.provider}</span>
                <span style={{ color: 'var(--primary)' }}>RTP {game.rtp}</span>
              </div>
            </div>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0, 240, 255, 0.2)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', opacity: 0, transition: 'opacity 0.3s' }} className="hover-overlay">
              <button className="btn btn-primary">Play Now</button>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .card:hover .hover-overlay { opacity: 1 !important; }
      `}</style>
    </div>
  );
}
