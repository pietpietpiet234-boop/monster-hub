import React, { useState } from 'react';
import {
  Search, Shield, User, MapPin, ExternalLink,
  FileWarning, AlertCircle, Eye, EyeOff, Copy, CheckCheck,
  Radar, Globe, Mail, Building2,
} from 'lucide-react';

interface OsintData {
  email: string;
  name: string;
  location: string;
  avatarUrl: string;
  breaches: number;
  domain: string;
  socialSignals: { platform: string; url: string }[];
}

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className="copy-btn" onClick={copy}>
      {copied ? <><CheckCheck size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
    </button>
  );
}

function DataRow({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', padding: '0.85rem 0', borderBottom: '1px solid var(--border)' }}>
      <span className="small muted" style={{ textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.7rem', fontWeight: 600 }}>{label}</span>
      <div className="flex gap-sm" style={{ alignItems: 'center' }}>
        {Icon && <Icon size={14} style={{ color: 'var(--primary)', flexShrink: 0 }} />}
        <span style={{ fontWeight: 500 }}>{value}</span>
      </div>
    </div>
  );
}

export default function IntelCore() {
  const [email, setEmail] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [data, setData] = useState<OsintData | null>(null);
  const [error, setError] = useState('');
  const [showRaw, setShowRaw] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSearching(true);
    setData(null);
    setError('');

    try {
      const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_BASE}/api/osint`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) throw new Error('Backend query failed');
      setData(await response.json());
    } catch (err: any) {
      setError(err.message || 'Connection failed — is the backend running?');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div>
      {/* Hero */}
      <div className="page-hero animate-up">
        <div className="flex-between">
          <div>
            <h2 className="heading-xl gradient-text">Intel Core</h2>
            <p className="muted mt-sm">Real-time email intelligence · Public footprint extraction · Breach correlation</p>
          </div>
          <div className="badge badge-cyan">
            <Radar size={11} />
            OSINT Engine v2
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="card card-primary card-glow-primary animate-up delay-1 mb-xl">
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
          <div className="field" style={{ flex: 1 }}>
            <label className="field-label">
              <Mail size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
              Target Email Address
            </label>
            <input
              className="input"
              type="email"
              placeholder="username@domain.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={isSearching}
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSearching}
            style={{ height: '44px', minWidth: '140px' }}
          >
            {isSearching
              ? <><span className="scan-ring" style={{ width: 18, height: 18, borderWidth: 2 }} /> Scanning...</>
              : <><Search size={16} /> Deep Scan</>
            }
          </button>
        </form>

        {error && (
          <div className="alert alert-danger mt-md">
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Scanning state */}
      {isSearching && (
        <div className="card animate-up" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <div className="scan-ring" style={{ width: 80, height: 80, marginBottom: '1.5rem' }} />
          <h3 className="heading-md neon-text mb-sm">Correlating Public Signals</h3>
          <p className="muted small">Querying breach databases · Resolving domain · Mapping social footprint...</p>
        </div>
      )}

      {/* Results */}
      {data && !isSearching && (
        <div className="animate-up">
          {/* Profile header */}
          <div className="card card-primary mb-lg">
            <div className="flex gap-lg" style={{ alignItems: 'flex-start' }}>
              <img
                src={data.avatarUrl || `https://api.dicebear.com/7.x/identicon/svg?seed=${data.email}`}
                alt="Avatar"
                style={{ width: 70, height: 70, borderRadius: 12, border: '2px solid rgba(0,240,255,0.3)', background: '#111', flexShrink: 0 }}
              />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="flex-between mb-sm">
                  <h3 className="heading-md">{data.name || 'Unknown Identity'}</h3>
                  <div className="flex gap-sm">
                    <span className={`badge ${data.breaches > 0 ? 'badge-red' : 'badge-green'}`}>
                      <FileWarning size={10} />
                      {data.breaches} Breach{data.breaches !== 1 ? 'es' : ''}
                    </span>
                    <CopyBtn text={data.email} />
                  </div>
                </div>
                <div className="flex gap-md flex-wrap" style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  <span><Mail size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />{data.email}</span>
                  {data.location && <span><MapPin size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />{data.location}</span>}
                  {data.domain && <span><Globe size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />{data.domain}</span>}
                </div>
              </div>
            </div>
          </div>

          <div className="grid-2 gap-lg">
            {/* Identity Data */}
            <div className="card">
              <div className="section-title mb-md">
                <User size={16} style={{ color: 'var(--primary)' }} />
                Profile Correlation
              </div>
              <DataRow label="Resolved Name"   value={data.name     || 'N/A'} icon={User} />
              <DataRow label="Location / Origin" value={data.location || 'Unknown'} icon={MapPin} />
              <DataRow label="Host Domain"     value={data.domain   || 'N/A'} icon={Building2} />
              <DataRow label="Email Address"   value={data.email}              icon={Mail} />
            </div>

            {/* Right column */}
            <div className="flex-col gap-lg">
              {/* Breach card */}
              <div className={`card ${data.breaches > 0 ? 'card-danger card-glow-danger' : 'card-green'}`}>
                <div className="section-title mb-md">
                  <FileWarning size={16} style={{ color: data.breaches > 0 ? 'var(--secondary)' : 'var(--green)' }} />
                  Breach Exposure
                </div>
                <div style={{ fontSize: '3rem', fontFamily: 'Orbitron', fontWeight: 900, color: data.breaches > 0 ? 'var(--secondary)' : 'var(--green)' }}>
                  {data.breaches}
                </div>
                <p className="small muted mt-sm">Known data breaches detected across monitored databases</p>
              </div>

              {/* Social signals */}
              <div className="card">
                <div className="section-title mb-md">
                  <ExternalLink size={16} style={{ color: 'var(--accent)' }} />
                  Social Signals ({data.socialSignals.length})
                </div>
                {data.socialSignals.length > 0 ? (
                  <div className="flex-col gap-sm">
                    {data.socialSignals.map((s, i) => (
                      <a
                        key={i}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="badge badge-purple"
                        style={{ width: 'fit-content', textDecoration: 'none' }}
                      >
                        <ExternalLink size={10} />
                        {s.platform}
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="small muted">No confirmed social profiles matched.</p>
                )}
              </div>
            </div>
          </div>

          {/* Raw toggle */}
          <div className="mt-lg">
            <button className="btn btn-ghost btn-sm" onClick={() => setShowRaw(v => !v)}>
              {showRaw ? <EyeOff size={14} /> : <Eye size={14} />}
              {showRaw ? 'Hide' : 'Show'} Raw Data
            </button>
            {showRaw && (
              <div className="card mt-sm" style={{ background: 'rgba(0,0,0,0.5)' }}>
                <pre className="small" style={{ color: 'var(--primary)', overflowX: 'auto', lineHeight: 1.6 }}>
                  {JSON.stringify(data, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
