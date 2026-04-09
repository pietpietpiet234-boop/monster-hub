import React, { useState } from 'react';
import { User, LogIn, UserPlus } from 'lucide-react';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('monster_user') || 'null'));

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        localStorage.setItem('monster_user', JSON.stringify(data.user));
      } else alert(data.error);
    } catch (e) { alert("Server error"); }
  };

  const handleRegister = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        handleLogin(new Event('submit') as any);
      } else alert(data.error);
    } catch (e) { alert("Server error"); }
  };

  const handleLogout = () => {
    localStorage.removeItem('monster_user');
    setUser(null);
  };

  if (user) {
    return (
      <div className="animate-slide card" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '1rem' }}>Welcome, {user.email}</h2>
        <h3 style={{ color: 'var(--primary)', marginBottom: '2rem' }}>Current Balance: ${user.balance.toFixed(2)}</h3>
        <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
      </div>
    );
  }

  return (
    <div className="animate-slide card" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>System Authentication</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div className="input-group">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div className="input-group">
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}><LogIn size={18} /> Login</button>
          <button type="button" onClick={handleRegister} className="btn btn-secondary" style={{ flex: 1 }}><UserPlus size={18} /> Register (Get $10)</button>
        </div>
      </form>
    </div>
  );
}
