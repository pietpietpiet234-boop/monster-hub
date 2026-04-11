import React, { useState } from 'react';
import {
  LogIn, UserPlus, LogOut, Shield, Mail, Lock,
  Eye, EyeOff, User, DollarSign, Zap, ChevronRight,
} from 'lucide-react';

interface UserData {
  email: string;
  balance: number;
  role?: string;
}

export default function Auth() {
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [mode, setMode]         = useState<'login' | 'register'>('login');
  const [user, setUser]         = useState<UserData | null>(
    JSON.parse(localStorage.getItem('monster_user') || 'null')
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        localStorage.setItem('monster_user', JSON.stringify(data.user));
      } else alert(data.error);
    } catch { alert('Server error — backend offline?'); }
    finally { setLoading(false); }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        // auto-login after register
        const res2 = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const d2 = await res2.json();
        if (res2.ok) { setUser(d2.user); localStorage.setItem('monster_user', JSON.stringify(d2.user)); }
      } else alert(data.error);
    } catch { alert('Server error'); }
    finally { setLoading(false); }
  };

  const handleLogout = () => {
    localStorage.removeItem('monster_user');
    setUser(null);
  };

  /* ── Logged In View ─────────────────────────────── */
  if (user) {
    return (
      <div style={{ maxWidth: 520, margin: '0 auto' }}>
        <div className="animate-up">
          <div className="page-hero">
            <h2 className="heading-xl gradient-text">Identity Gate</h2>
            <p className="muted mt-sm">Authenticated session active</p>
          </div>

          {/* Profile card */}
          <div className="card card-primary mb-lg" style={{ padding: '2rem' }}>
            <div className="flex gap-lg" style={{ alignItems: 'center', marginBottom: '2rem' }}>
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, fontSize: '1.5rem', fontFamily: 'Orbitron', fontWeight: 900, color: '#000',
              }}>
                {user.email[0].toUpperCase()}
              </div>
              <div>
                <div className="heading-md mb-sm">{user.email}</div>
                <span className={`badge ${user.role === 'admin' ? 'badge-red' : 'badge-cyan'}`}>
                  <Shield size={10} />
                  {user.role ?? 'Standard User'}
                </span>
              </div>
            </div>

            <div className="divider" />

            {/* Balance */}
            <div className="flex-between" style={{ padding: '1rem 0' }}>
              <div className="flex gap-sm" style={{ alignItems: 'center' }}>
                <div className="stat-icon green" style={{ width: 36, height: 36 }}>
                  <DollarSign size={18} />
                </div>
                <div>
                  <div className="small muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1 }}>Account Balance</div>
                  <div style={{ fontFamily: 'Orbitron', fontSize: '1.4rem', fontWeight: 700, color: 'var(--green)' }}>
                    ${user.balance.toFixed(2)}
                  </div>
                </div>
              </div>
              <button className="btn btn-primary btn-sm">
                <Zap size={13} /> Add Funds
              </button>
            </div>

            <div className="divider" />

            {/* Quick links */}
            <div className="flex-col gap-sm mt-md">
              {[
                { label: 'Place SMM Order', href: '/growth' },
                { label: 'Run OSINT Scan',  href: '/osint' },
                { label: 'Open Arcade',     href: '/casino' },
              ].map((l, i) => (
                <a key={i} href={l.href} className="btn btn-ghost w-full" style={{ justifyContent: 'space-between' }}>
                  {l.label} <ChevronRight size={16} />
                </a>
              ))}
            </div>
          </div>

          <button className="btn btn-secondary w-full" onClick={handleLogout}>
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>
    );
  }

  /* ── Auth Form ────────────────────────────────────── */
  return (
    <div style={{ maxWidth: 480, margin: '0 auto' }}>
      <div className="page-hero animate-up">
        <h2 className="heading-xl gradient-text">Identity Gate</h2>
        <p className="muted mt-sm">Access your MonsterHub account</p>
      </div>

      {/* Tab switcher */}
      <div className="animate-up delay-1" style={{ display: 'flex', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-sm)', padding: 4, marginBottom: '1.5rem' }}>
        {(['login', 'register'] as const).map(m => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`btn ${mode === m ? 'btn-primary' : 'btn-ghost'}`}
            style={{ flex: 1, borderRadius: 6, transition: 'all 0.2s' }}
          >
            {m === 'login' ? <LogIn size={15} /> : <UserPlus size={15} />}
            {m === 'login' ? 'Sign In' : 'Register'}
          </button>
        ))}
      </div>

      <div className="card card-primary card-glow-primary animate-up delay-2" style={{ padding: '2rem' }}>
        {mode === 'register' && (
          <div className="alert alert-success mb-lg">
            <Zap size={15} style={{ flexShrink: 0 }} />
            <span>Register now and receive <strong>$10 free credit</strong> to your account.</span>
          </div>
        )}

        <form onSubmit={mode === 'login' ? handleLogin : handleRegister} className="flex-col gap-lg">
          <div className="field">
            <label className="field-label">
              <Mail size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
              Email Address
            </label>
            <input
              className="input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label className="field-label">
              <Lock size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                type={showPw ? 'text' : 'password'}
                placeholder={mode === 'register' ? 'Create a strong password' : 'Your password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                style={{ paddingRight: '3rem' }}
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
            {loading
              ? <><span className="scan-ring" style={{ width: 18, height: 18, borderWidth: 2 }} /> Processing...</>
              : mode === 'login'
                ? <><LogIn size={17} /> Sign In</>
                : <><UserPlus size={17} /> Create Account + Claim $10</>
            }
          </button>
        </form>

        <div className="divider" />

        <div className="flex-center gap-sm" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <Shield size={13} />
          <span>Encrypted · No logs · Anonymous access supported</span>
        </div>
      </div>
    </div>
  );
}
