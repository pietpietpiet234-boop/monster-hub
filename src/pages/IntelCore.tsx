import React, { useState } from 'react';
import { Search, Shield, User, MapPin, ExternalLink, FileWarning, AlertCircle } from 'lucide-react';

interface OsintData {
  email: string;
  name: string;
  location: string;
  avatarUrl: string;
  breaches: number;
  domain: string;
  socialSignals: { platform: string; url: string }[];
}

export default function IntelCore() {
  const [email, setEmail] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [data, setData] = useState<OsintData | null>(null);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSearching(true);
    setData(null);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/osint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      if (!response.ok) throw new Error('Query failed');
      const result = await response.json();
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Verification Error. Backend down?');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="animate-slide">
      <div className="page-header">
        <h2 className="title-neon">OSINT Core</h2>
        <p>Real-time backend intelligence. Extract public footprints via direct API queries.</p>
      </div>

      <div className="card" style={{ marginBottom: '3rem' }}>
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="input-group" style={{ flex: 1 }}>
            <input 
              type="email" 
              placeholder="Target Email Address (e.g. username@gmail.com)" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSearching}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={isSearching}>
            {isSearching ? 'Extracting...' : <><Search size={18} /> Deep Scan</>}
          </button>
        </form>
        {error && <div style={{ color: 'var(--secondary)', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><AlertCircle size={16} /> {error}</div>}
      </div>

      {isSearching && (
        <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--primary)' }}>
          <Shield className="animate-slide" size={48} style={{ margin: '0 auto 1rem', animation: 'pulseGlow 1s infinite' }} />
          <h3>Correlating Public Signals from Live Networks...</h3>
        </div>
      )}

      {data && !isSearching && (
        <div className="grid-2 animate-slide">
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
              <User size={20} color="var(--primary)" /> Profile Correlation
            </h3>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
              <img src={data.avatarUrl} alt="Avatar" style={{ width: '80px', height: '80px', borderRadius: '8px', border: '2px solid var(--border-color)' }} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Resolved Name</p>
                  <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>{data.name}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Location / Origin</p>
                  <p style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14} /> {data.location}</p>
                </div>
                <div>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Host Domain</p>
                  <p>{data.domain}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid-2">
            <div className="card" style={{ border: '1px solid rgba(255, 0, 60, 0.4)', background: 'linear-gradient(135deg, rgba(255,0,60,0.1), transparent)' }}>
              <FileWarning size={32} color="var(--secondary)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '0.5rem', color: 'var(--secondary)' }}>Breach Exposure</h4>
              <p style={{ fontSize: '2rem', fontWeight: 700 }}>{data.breaches}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Known data breaches</p>
            </div>
            
            <div className="card">
              <ExternalLink size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '0.5rem' }}>Social Networks</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {data.socialSignals.length > 0 ? data.socialSignals.map((s, i) => (
                  <li key={i}>
                     <a href={s.url} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'underline' }}>{s.platform} Profile Linked</a>
                  </li>
                )) : (
                  <li>No exact exact social profiles matched.</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
