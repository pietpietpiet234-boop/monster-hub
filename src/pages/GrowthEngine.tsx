import React, { useState, useEffect } from 'react';
import {
  ShoppingCart, CheckCircle2, Bitcoin, ShieldAlert,
  ArrowLeft, Activity, Loader2, Copy, CheckCheck, Zap,
} from 'lucide-react';

interface Order {
  id: number;
  service: string;
  quantity: number;
  link: string;
  status: string;
  price_usd: number;
}

const PRICING: Record<string, number> = {
  'Instagram Followers': 12.50,
  'Instagram Likes':     5.00,
  'Instagram Views':     4.00,
  'TikTok Views':        2.50,
  'TikTok Followers':    15.00,
  'TikTok Likes':        4.50,
  'YouTube Views':       10.00,
  'YouTube Likes':       7.50,
  'YouTube Subscribers': 60.00,
  'Twitter Followers':   22.50,
  'Spotify Plays':       3.00,
};

function CopyAddress({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="btc-box flex-between" style={{ gap: '1rem' }}>
      <span style={{ flex: 1, wordBreak: 'break-all', fontSize: '0.82rem' }}>{address}</span>
      <button
        className="copy-btn"
        style={{ flexShrink: 0 }}
        onClick={() => { navigator.clipboard.writeText(address); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      >
        {copied ? <><CheckCheck size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
      </button>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const paid = status === 'Paid & Delivered';
  const pending = status.toLowerCase().includes('pending') || status.toLowerCase().includes('await');
  return (
    <span className={`badge ${paid ? 'badge-green' : pending ? 'badge-gold' : 'badge-purple'}`}>
      {paid ? <CheckCircle2 size={10} /> : pending ? <Loader2 size={10} /> : <Activity size={10} />}
      {status}
    </span>
  );
}

export default function GrowthEngine() {
  const [service, setService] = useState('Instagram Followers');
  const [targetUrl, setTargetUrl] = useState('');
  const [quantity, setQuantity] = useState(1000);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const [checkoutData, setCheckoutData] = useState<{
    orderId: number; btcAddress: string; amountUsd: number; expectedBtc: number;
  } | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  const rate = PRICING[service] ?? 1;
  const currentPrice = (quantity / 1000) * rate;

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/orders`);
      if (res.ok) setOrders(await res.json());
    } catch { /* backend offline */ }
  };

  useEffect(() => {
    fetchOrders();
    const iv = setInterval(fetchOrders, 15000);
    return () => clearInterval(iv);
  }, []);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUrl || quantity < 100) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/order/crypto`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, service, link: targetUrl, quantity, price_usd: currentPrice }),
      });
      const data = await res.json();
      if (res.ok) {
        setCheckoutData({ orderId: data.orderId, btcAddress: data.btcAddress, amountUsd: currentPrice, expectedBtc: data.expectedBtc });
        fetchOrders();
      } else alert(data.error);
    } catch { alert('Order generation failed — backend offline?'); }
    finally { setLoading(false); }
  };

  /* ── BTC Checkout Screen ──────────────────────────── */
  if (checkoutData) {
    return (
      <div className="animate-up" style={{ maxWidth: 600, margin: '0 auto' }}>
        <div className="card card-primary" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(247,147,26,0.12)', border: '2px solid rgba(247,147,26,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <Bitcoin size={36} color="#f7931a" />
          </div>
          <h2 className="heading-lg mb-sm" style={{ color: '#f7931a' }}>Awaiting BTC Payment</h2>
          <p className="muted small mb-xl">Order #{checkoutData.orderId} locked — blockchain scanning active</p>

          <div className="card" style={{ background: 'rgba(0,0,0,0.4)', marginBottom: '1.5rem', textAlign: 'left' }}>
            <div className="text-center mb-lg">
              <div style={{ fontFamily: 'Orbitron', fontSize: '2.8rem', fontWeight: 900, color: '#f7931a', lineHeight: 1 }}>
                {checkoutData.expectedBtc}
              </div>
              <div className="small muted mt-sm">BTC · (${checkoutData.amountUsd.toFixed(2)} USD)</div>
            </div>

            <div className="field-label mb-sm">Send exactly to this address:</div>
            <CopyAddress address={checkoutData.btcAddress} />

            <div className="flex gap-sm mt-md" style={{ marginTop: '1rem' }}>
              <a href={`bitcoin:${checkoutData.btcAddress}?amount=${checkoutData.expectedBtc}`} className="btn btn-primary" style={{ flex: 1, padding: '1rem', fontSize: '1rem' }}>
                Open Bitcoin App
              </a>
              <a href={`https://buy.moonpay.com?currencyCode=btc&walletAddress=${checkoutData.btcAddress}`} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ flex: 1, padding: '1rem', fontSize: '1rem' }}>
                Buy BTC with Card
              </a>
            </div>
          </div>

          <div className="alert alert-info mb-lg">
            <ShieldAlert size={15} style={{ flexShrink: 0 }} />
            <span>Delivery executes automatically upon 1 blockchain confirmation. No action needed.</span>
          </div>

          <button className="btn btn-ghost" onClick={() => setCheckoutData(null)}>
            <ArrowLeft size={16} /> Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  /* ── Main Panel ───────────────────────────────────── */
  return (
    <div>
      <div className="page-hero animate-up">
        <div className="flex-between">
          <div>
            <h2 className="heading-xl gradient-text">Growth Engine</h2>
            <p className="muted mt-sm">Premium social media boosting · Automated crypto fulfillment pipeline</p>
          </div>
          <div className="badge badge-gold">
            <Zap size={11} />
            BTC Powered
          </div>
        </div>
      </div>

      <div className="grid-2 gap-xl animate-up delay-1" style={{ alignItems: 'start' }}>

        {/* Order Form */}
        <div className="card card-glow-primary">
          <div className="section-title mb-lg">
            <ShoppingCart size={16} style={{ color: 'var(--primary)' }} />
            Configure Order
          </div>

          <form onSubmit={handleCheckout} className="flex-col gap-lg">
            <div className="field">
              <label className="field-label">Service</label>
              <select className="input" value={service} onChange={e => setService(e.target.value)}>
                {Object.keys(PRICING).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="field">
              <label className="field-label">Target Profile / Post URL</label>
              <input
                className="input"
                type="url"
                placeholder="https://instagram.com/username"
                value={targetUrl}
                onChange={e => setTargetUrl(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label className="field-label">Quantity (min 100)</label>
              <input
                className="input"
                type="number"
                min={100}
                step={100}
                value={quantity}
                onChange={e => setQuantity(parseInt(e.target.value) || 100)}
                required
              />
              <span className="small muted mt-sm">
                Rate: ${rate.toFixed(2)} per 1,000 units
              </span>
            </div>

            <div className="field">
              <label className="field-label">Receipt Email (optional)</label>
              <input
                className="input"
                type="email"
                placeholder="customer@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            {/* Price box */}
            <div className="card card-primary" style={{ padding: '1.25rem' }}>
              <div className="flex-between">
                <span className="small muted">Estimated Total</span>
                <div>
                  <div className="price-display">${currentPrice.toFixed(2)}</div>
                  <div className="small muted text-center">paid in BTC</div>
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full btn-lg" disabled={loading}>
              {loading
                ? <><span className="scan-ring" style={{ width: 18, height: 18, borderWidth: 2 }} /> Processing...</>
                : <><Bitcoin size={18} /> Proceed to Crypto Checkout</>
              }
            </button>
          </form>
        </div>

        {/* Live Orders */}
        <div className="card">
          <div className="section-header">
            <span className="section-title">
              <Activity size={16} style={{ color: 'var(--primary)' }} />
              Live Order Tracking
            </span>
            <span className="badge badge-green">
              <span className="live-dot" style={{ width: 6, height: 6 }} />
              Auto-refresh
            </span>
          </div>

          <div style={{ maxHeight: 560, overflowY: 'auto', paddingRight: 4 }}>
            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                <Activity size={40} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
                <p className="small">No orders yet. Configure one to get started.</p>
              </div>
            ) : (
              <div className="flex-col gap-sm">
                {orders.map(o => (
                  <div key={o.id} className="order-row">
                    <div className="flex-between mb-sm">
                      <span style={{ fontFamily: 'Orbitron', fontSize: '0.75rem', color: 'var(--primary)' }}>
                        #{o.id}
                      </span>
                      <span className="neon-text small">${o.price_usd.toFixed(2)}</span>
                    </div>
                    <div className="small" style={{ fontWeight: 600, marginBottom: '0.3rem' }}>
                      {o.quantity.toLocaleString()} × {o.service}
                    </div>
                    <div className="flex-between mt-sm">
                      <span className="small muted" style={{ maxWidth: '60%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {o.link}
                      </span>
                      <StatusBadge status={o.status} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
