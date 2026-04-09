import React, { useState, useEffect } from 'react';
import { ShoppingCart, CheckCircle, Bitcoin, ShieldAlert, ArrowLeft, Activity } from 'lucide-react';

interface Order {
  id: number;
  service: string;
  quantity: number;
  link: string;
  status: string;
  price_usd: number;
}

export default function GrowthEngine() {
  const [service, setService] = useState('Instagram Followers');
  const [targetUrl, setTargetUrl] = useState('');
  const [quantity, setQuantity] = useState(1000);
  const [email, setEmail] = useState('');
  
  const [checkoutData, setCheckoutData] = useState<{orderId: number, btcAddress: string, amountUsd: number, expectedBtc: number} | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  const pricingRates: Record<string, number> = {
    'Instagram Followers': 2.50,
    'Instagram Likes': 1.00,
    'TikTok Views': 0.50,
    'TikTok Followers': 3.00,
    'YouTube Views': 2.00,
    'YouTube Likes': 1.50,
    'YouTube Subscribers': 12.00
  };

  const currentPrice = (quantity / 1000) * pricingRates[service];

  const fetchOrders = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/orders');
      if (res.ok) setOrders(await res.json());
    } catch (e) {
      console.log('Failed to fetch orders');
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 15000);
    return () => clearInterval(interval);
  }, []);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUrl || quantity <= 0) {
      alert("Please fill in valid URL and Quantity.");
      return;
    }
    
    try {
      const response = await fetch('http://localhost:5000/api/order/crypto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          email, 
          service, 
          link: targetUrl, 
          quantity, 
          price_usd: currentPrice 
        })
      });
      const data = await response.json();
      if (response.ok) {
        setCheckoutData({
          orderId: data.orderId,
          btcAddress: data.btcAddress,
          amountUsd: currentPrice,
          expectedBtc: data.expectedBtc
        });
        fetchOrders();
      } else {
        alert(data.error);
      }
    } catch (err) {
      alert('Order generation failed.');
    }
  };

  if (checkoutData) {
    return (
      <div className="animate-slide">
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', border: '1px solid var(--primary)' }}>
          <Bitcoin size={64} color="#f7931a" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ marginBottom: '0.5rem' }}>Awaiting BTC Payment</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Order #{checkoutData.orderId} is locked. System actively scanning blockchain.</p>
          
          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '2rem', borderRadius: '8px', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#f7931a', marginBottom: '0.5rem' }}>
              {checkoutData.expectedBtc} <span style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>BTC</span>
            </h3>
            <p style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>(${checkoutData.amountUsd.toFixed(2)} USD Equivalent)</p>
            
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Send EXACTLY the amount above to:</p>
            <div style={{ background: 'var(--bg-dark)', padding: '1rem', borderRadius: '4px', border: '1px dashed var(--border-color)', userSelect: 'all', fontSize: '1.2rem', color: 'var(--primary)', letterSpacing: '1px', wordBreak: 'break-all' }}>
              {checkoutData.btcAddress}
            </div>
            
            <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--text-muted)' }}>
               <ShieldAlert size={16} /> <span>Delivery executes automatically upon 1 confirmation.</span>
            </div>
          </div>

          <button className="btn btn-secondary" onClick={() => setCheckoutData(null)}>
            <ArrowLeft size={18} /> Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-slide">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <h2 className="title-neon">Growth Engine Direct</h2>
        <p>Premium Social Media Boosting. Direct Automated Crypto Fulfillment Pipeline.</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start', marginBottom: '3rem' }}>
        <div className="card">
          <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingCart size={20} /> Configure Order
          </h3>
          
          <form onSubmit={handleCheckout} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Select Service</label>
              <select className="input-group input" style={{ width: '100%', background: 'rgba(0,0,0,0.3)', color: 'var(--text-main)', padding: '1rem', border: '1px solid var(--border-color)', borderRadius: '8px' }} value={service} onChange={(e) => setService(e.target.value)}>
                {Object.keys(pricingRates).map(srv => <option key={srv} value={srv}>{srv}</option>)}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Target Profile or Post URL</label>
              <div className="input-group">
                <input type="text" placeholder="https://instagram.com/..." value={targetUrl} onChange={(e) => setTargetUrl(e.target.value)} required />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Quantity</label>
              <div className="input-group">
                <input type="number" min="100" step="100" placeholder="Minimum: 100" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value))} required />
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Rate: ${(pricingRates[service]).toFixed(2)} per 1000 units</p>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Receipt Email (Optional)</label>
              <div className="input-group">
                <input type="email" placeholder="customer@mail.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>

            <div style={{ marginTop: '1rem', background: 'rgba(0, 240, 255, 0.05)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0, 240, 255, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <span style={{ fontSize: '1.2rem' }}>Total Cost:</span>
               <span style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--primary)', fontFamily: 'Orbitron' }}>${currentPrice.toFixed(2)}</span>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}>
              Proceed to Crypto Checkout
            </button>
          </form>
        </div>

        <div className="card">
           <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={20} /> Live Order Tracking
          </h3>
          <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
            {orders.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No recent orders in network.</p> : (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 {orders.map(o => (
                   <div key={o.id} style={{ background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', borderLeft: '3px solid var(--secondary)' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                       <span style={{ fontFamily: 'Orbitron', fontWeight: 'bold' }}>#{o.id} - {o.quantity} {o.service}</span>
                       <span style={{ color: 'var(--primary)' }}>${o.price_usd.toFixed(2)}</span>
                     </div>
                     <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', wordBreak: 'break-all', marginBottom: '0.5rem' }}>{o.link}</p>
                     
                     <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'rgba(255, 255, 255, 0.1)', padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem', color: o.status === 'Paid & Delivered' ? '#00ff00' : 'var(--text-muted)' }}>
                       <CheckCircle size={12} color={o.status === 'Paid & Delivered' ? "#00ff00" : "#f7931a"} /> {o.status}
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
