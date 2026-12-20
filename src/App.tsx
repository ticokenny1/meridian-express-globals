import React, { useState, useEffect } from 'react';

// ===== MERIDIAN EXPRESS — BOLT EXACT REBUILD — FINAL FIXED =====
// Navy #0A1633, Orange #FF5A00, Light #EEF2F7, Muted #5B6B85
// CONTACT IS SEPARATED: Email, Phone, Address are NEVER in same element
const NAVY = '#0A1633';
const ORANGE = '#FF5A00';
const LIGHT = '#EEF2F7';
const MUTED = '#5B6B85';
const EMAIL = 'meridianexpressglobals@gmail.com';
const PHONE = '+1 (262) 374-5619';
const ADDRESS = '1200 Harbor Boulevard, Suite 450, Milwaukee, WI 53202';

type Shipment = { id: string; from: string; to: string; status: string; eta: string; service: string; weight: string; history: { t: string; d: string; loc: string }[] };
type User = { name: string; email: string; pass: string; role: string };

const SAMPLES: Shipment[] = [
  { id: 'MRX 4827 9913 5567', from: 'Milwaukee, WI', to: 'Toronto, Canada', status: 'In transit', eta: 'Thu, Dec 18 • by 10:30 AM', service: 'Meridian Express', weight: '2.4 kg', history: [{ t: 'Dec 15, 9:12 AM', d: 'Departed Milwaukee sort facility', loc: 'Milwaukee, WI' }, { t: 'Dec 14, 6:40 PM', d: 'Arrived at sort facility', loc: 'Milwaukee, WI' }, { t: 'Dec 14, 11:02 AM', d: 'Picked up by courier', loc: 'Milwaukee, WI' }] },
  { id: 'MRX 1193 0045 7821', from: 'Chicago, IL', to: 'London, UK', status: 'Delivered', eta: 'Delivered Dec 12', service: 'Meridian Priority', weight: '5.0 kg', history: [{ t: 'Dec 12, 2:15 PM', d: 'Delivered — Signed by J. Cooper', loc: 'London, UK' }, { t: 'Dec 11, 8:00 AM', d: 'Out for delivery', loc: 'London, UK' }] },
  { id: 'MRX 7745 0021 3390', from: 'Milwaukee, WI', to: 'Austin, TX', status: 'Label created', eta: 'Pickup scheduled', service: 'Meridian Sprint', weight: '1.2 kg', history: [{ t: 'Dec 15, 8:00 AM', d: 'Label created', loc: 'Milwaukee, WI' }] },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <div style={{ lineHeight: 1, textAlign: 'center', fontWeight: 900, fontSize: 20 }}>
          <div style={{ color: ORANGE }}>▬</div><div style={{ color: '#fff', marginTop: -4 }}>▬</div>
        </div>
      </div>
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontWeight: 900, fontSize: 24, color: light ? '#fff' : NAVY, letterSpacing: -0.5 }}>Meridian</div>
        <div style={{ fontSize: 11, letterSpacing: 4, color: '#2B4A7A', fontWeight: 700, marginTop: 3 }}>EXPRESS</div>
      </div>
    </div>
  );
}

// SEPARATED CONTACT ROW - Email and Phone in DIFFERENT divs, never joined
function ContactRow() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span>✉️</span><span>{EMAIL}</span></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span>📞</span><span>{PHONE}</span></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span>📍</span><span>{ADDRESS}</span></div>
    </div>
  );
}

export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(window.location.hash.includes('admin'));
  const [trackId, setTrackId] = useState('');
  const [trackResult, setTrackResult] = useState<Shipment | null>(null);
  const [trackError, setTrackError] = useState('');
  const [shipments, setShipments] = useState<Shipment[]>(() => { try { return JSON.parse(localStorage.getItem('mx_shipments') || 'null') || SAMPLES; } catch { return SAMPLES; } });
  const [quote, setQuote] = useState({ from: 'Milwaukee, WI', to: 'Toronto, Canada', weight: '2.5', service: 'Meridian Express' });
  const [quotePrice, setQuotePrice] = useState<number | null>(null);
  const [create, setCreate] = useState({ name: '', from: '', to: '', contents: 'Documents, electronics...', l: '30', w: '20', h: '10' });
  const [createdId, setCreatedId] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [users, setUsers] = useState<User[]>(() => { try { return JSON.parse(localStorage.getItem('mx_users') || '[]'); } catch { return []; } });
  const [me, setMe] = useState<User | null>(() => { try { return JSON.parse(localStorage.getItem('mx_me') || 'null'); } catch { return null; } });
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [auth, setAuth] = useState({ name: '', email: '', pass: '' });
  const [authMsg, setAuthMsg] = useState('');
  const [adminTab, setAdminTab] = useState<'overview' | 'shipments' | 'users'>('overview');
  const [newShip, setNewShip] = useState({ id: '', from: 'Milwaukee, WI', to: '', status: 'In transit', service: 'Meridian Express', weight: '2.0 kg', eta: '' });

  useEffect(() => { const f = () => setIsAdminRoute(window.location.hash.includes('admin')); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
  useEffect(() => { localStorage.setItem('mx_shipments', JSON.stringify(shipments)); }, [shipments]);
  useEffect(() => { localStorage.setItem('mx_users', JSON.stringify(users)); }, [users]);
  useEffect(() => { localStorage.setItem('mx_me', JSON.stringify(me)); }, [me]);

  const doTrack = (id?: string) => {
    const q = (id || trackId).trim().toUpperCase().replace(/\s+/g, ' ');
    const found = shipments.find(s => s.id.toUpperCase() === q || s.id.replace(/\s/g, '') === q.replace(/\s/g, ''));
    if (found) { setTrackResult(found); setTrackError(''); } else { setTrackResult(null); setTrackError('No shipment found for ' + q + '. Try a sample below.'); }
  };
  const doQuote = () => { const w = parseFloat(quote.weight) || 1; let base = 35 + (w * 6); if (quote.service === 'Meridian Sprint') base = base * 1.4; if (quote.service === 'Meridian Priority') base = base * 1.8; setQuotePrice(Math.round(base)); };
  const doCreate = () => {
    const id = 'MRX ' + Math.floor(1000 + Math.random() * 9000) + ' ' + Math.floor(1000 + Math.random() * 9000) + ' ' + Math.floor(1000 + Math.random() * 9000);
    const s: Shipment = { id, from: create.from || 'Milwaukee, WI', to: create.to || 'Toronto, Canada', status: 'Label created', eta: 'Pickup scheduled', service: 'Meridian Express', weight: '2.0 kg', history: [{ t: 'Just now', d: 'Label created', loc: create.from || 'Milwaukee, WI' }] };
    setShipments([s, ...shipments]); setCreatedId(id); setTrackId(id);
  };
  const doAuth = () => {
    if (authMode === 'signup') {
      if (!auth.name || !auth.email || !auth.pass) { setAuthMsg('Fill all fields'); return; }
      if (users.find(u => u.email === auth.email)) { setAuthMsg('Account exists — login'); return; }
      const role = users.length === 0 ? 'Admin' : 'Customer'; const u = { ...auth, role }; setUsers([...users, u]); setMe(u); setAuthMsg('Account created as ' + role);
    } else {
      const u = users.find(u => u.email === auth.email && u.pass === auth.pass);
      if (!u) { setAuthMsg('Wrong email / password'); return; } setMe(u); setAuthMsg('Welcome back, ' + u.name);
    }
  };

  if (isAdminRoute) {
    if (!me) return (
      <div style={{ minHeight: '100vh', background: LIGHT, padding: 20, fontFamily: 'system-ui' }}>
        <div style={{ maxWidth: 440, margin: '40px auto', background: '#fff', borderRadius: 20, padding: 28, border: '1px solid #DCE3EC' }}>
          <Logo /><h1 style={{ color: NAVY, fontSize: 28, margin: '18px 0 4px' }}>Meridian Express — Admin Login</h1>
          <p style={{ color: MUTED }}>First account created becomes Admin / Owner.</p>
          <div style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
            <button onClick={() => setAuthMode('login')} style={{ flex: 1, padding: 12, borderRadius: 999, border: '1px solid #DCE3EC', background: authMode === 'login' ? NAVY : '#fff', color: authMode === 'login' ? '#fff' : NAVY, fontWeight: 700 }}>Login</button>
            <button onClick={() => setAuthMode('signup')} style={{ flex: 1, padding: 12, borderRadius: 999, border: '1px solid #DCE3EC', background: authMode === 'signup' ? ORANGE : '#fff', color: authMode === 'signup' ? '#fff' : NAVY, fontWeight: 700 }}>Create Account</button>
          </div>
          {authMode === 'signup' && <input placeholder="Full name" value={auth.name} onChange={e => setAuth({ ...auth, name: e.target.value })} style={{ width: '100%', padding: 13, borderRadius: 12, border: '1px solid #CBD5E1', marginBottom: 10 }} />}
          <input placeholder="Email" value={auth.email} onChange={e => setAuth({ ...auth, email: e.target.value })} style={{ width: '100%', padding: 13, borderRadius: 12, border: '1px solid #CBD5E1', marginBottom: 10 }} />
          <input type="password" placeholder="Password" value={auth.pass} onChange={e => setAuth({ ...auth, pass: e.target.value })} style={{ width: '100%', padding: 13, borderRadius: 12, border: '1px solid #CBD5E1', marginBottom: 12 }} />
          <button onClick={doAuth} style={{ width: '100%', padding: 14, borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800, fontSize: 16 }}>Continue →</button>
          {authMsg && <p style={{ color: NAVY, fontWeight: 700, textAlign: 'center' }}>{authMsg}</p>}
          <p style={{ textAlign: 'center', marginTop: 16 }}><a href="#" onClick={() => { window.location.hash = ''; setIsAdminRoute(false); }} style={{ color: '#2B4A7A' }}>← Back to public site</a></p>
        </div>
      </div>
    );
    return (
      <div style={{ minHeight: '100vh', background: LIGHT, fontFamily: 'system-ui', padding: 16 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}><Logo /><div><b>{me.name}</b> • {me.role} <button onClick={() => { setMe(null); }} style={{ marginLeft: 8, padding: '8px 14px', borderRadius: 999, border: '1px solid #DCE3EC', background: '#fff' }}>Logout</button></div></div>
          <h1 style={{ color: NAVY, fontSize: 32 }}>Admin Dashboard</h1>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>{(['overview', 'shipments', 'users'] as const).map(t => <button key={t} onClick={() => setAdminTab(t)} style={{ padding: '10px 18px', borderRadius: 999, border: '1px solid #DCE3EC', background: adminTab === t ? NAVY : '#fff', color: adminTab === t ? '#fff' : NAVY, fontWeight: 700, textTransform: 'capitalize' }}>{t}</button>)}</div>
          {adminTab === 'overview' && <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14, marginTop: 16 }}>{[{ l: 'Total shipments', v: shipments.length }, { l: 'In transit', v: shipments.filter(s => s.status === 'In transit').length }, { l: 'Delivered', v: shipments.filter(s => s.status === 'Delivered').length }, { l: 'Users', v: users.length }].map(c => <div key={c.l} style={{ background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #DCE3EC' }}><div style={{ color: MUTED, fontSize: 13, fontWeight: 700, textTransform: 'uppercase' }}>{c.l}</div><div style={{ fontSize: 32, fontWeight: 900, color: NAVY }}>{c.v}</div></div>)}</div>}
          {adminTab === 'shipments' && <div style={{ background: '#fff', borderRadius: 16, padding: 20, marginTop: 16, border: '1px solid #DCE3EC' }}>
            <h3 style={{ color: NAVY }}>Add / Update Shipment</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 10 }}>
              <input placeholder="Tracking ID e.g. MRX 1234..." value={newShip.id} onChange={e => setNewShip({ ...newShip, id: e.target.value })} style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
              <input placeholder="To (City, Country)" value={newShip.to} onChange={e => setNewShip({ ...newShip, to: e.target.value })} style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
              <select value={newShip.status} onChange={e => setNewShip({ ...newShip, status: e.target.value })} style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }}><option>Label created</option><option>In transit</option><option>Out for delivery</option><option>Delivered</option><option>On hold</option></select>
              <input placeholder="ETA" value={newShip.eta} onChange={e => setNewShip({ ...newShip, eta: e.target.value })} style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
            </div>
            <button onClick={() => { if (!newShip.id || !newShip.to) return; const ex = shipments.find(s => s.id === newShip.id); if (ex) setShipments(shipments.map(s => s.id === newShip.id ? { ...s, status: newShip.status, to: newShip.to, eta: newShip.eta || s.eta, history: [{ t: 'Just now', d: newShip.status, loc: newShip.to }, ...s.history] } : s)); else setShipments([{ id: newShip.id, from: newShip.from, to: newShip.to, status: newShip.status, eta: newShip.eta || 'Updating...', service: newShip.service, weight: newShip.weight, history: [{ t: 'Just now', d: newShip.status, loc: newShip.to }] }, ...shipments]); }} style={{ marginTop: 12, padding: '12px 22px', borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800 }}>Save Shipment →</button>
            <div style={{ marginTop: 16 }}>{shipments.map(s => <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px solid #EEF2F7', flexWrap: 'wrap', gap: 8 }}><div><b>{s.id}</b><div style={{ color: MUTED, fontSize: 13 }}>{s.from} → {s.to}</div></div><span style={{ background: s.status === 'Delivered' ? '#E6F7E6' : '#FFF1E6', color: NAVY, padding: '6px 12px', borderRadius: 999, fontWeight: 700, fontSize: 13, height: 'fit-content' }}>{s.status}</span></div>)}</div>
          </div>}
          {adminTab === 'users' && <div style={{ background: '#fff', borderRadius: 16, padding: 20, marginTop: 16, border: '1px solid #DCE3EC' }}><h3 style={{ color: NAVY }}>Users ({users.length})</h3>{users.map(u => <div key={u.email} style={{ padding: '10px 0', borderTop: '1px solid #EEF2F7' }}><b>{u.name}</b> — {u.email} • <span style={{ color: ORANGE, fontWeight: 700 }}>{u.role}</span></div>)}{users.length === 0 && <p style={{ color: MUTED }}>No users yet.</p>}</div>}
          <p style={{ textAlign: 'center', marginTop: 20 }}><a href="#" onClick={() => { window.location.hash = ''; setIsAdminRoute(false); }} style={{ color: '#2B4A7A' }}>← Back to public site</a></p>
        </div>
      </div>
    );
  }

  const services = [
    { t: 'Meridian Sprint', s: 'Same-day, point-to-point', d: 'Dedicated courier for urgent documents and high-value parcels within major metros.', del: 'Same day', max: '25 kg', icon: '⚡', pts: ['Dedicated courier', 'Live GPS tracking', 'Proof of delivery'] },
    { t: 'Meridian Express', s: '1–3 days, domestic + intl', d: 'Our flagship door-to-door service with full tracking and fast customs clearance.', del: '1–3 days', max: '70 kg', icon: '📦', pts: ['Door-to-door', 'Customs handled', 'Insurance included'] },
    { t: 'Meridian Priority', s: 'Next flight out', d: 'Time-critical air freight on the next available flight. For when hours matter.', del: 'Next flight', max: '200 kg', icon: '✈️', pts: ['Next-flight booking', 'Priority handling', '24/7 support'] },
    { t: 'Meridian Freight', s: 'Ocean + air freight', d: 'FCL / LCL ocean and consolidated air for bulk, pallets and project cargo.', del: '5–25 days', max: '10,000 kg', icon: '🚢', pts: ['FCL & LCL', 'Pallet & project cargo', 'Port-to-door'] },
    { t: 'Meridian E-Commerce', s: 'For online stores', d: 'Plug-and-play fulfilment, returns and cross-border checkout for Shopify, Woo & more.', del: '2–5 days', max: '30 kg', icon: '🛒', pts: ['API + plugins', 'Returns portal', 'Branded tracking'] },
    { t: 'Meridian Special', s: 'White-glove & secure', d: 'Temperature-controlled, fragile, art and high-value moves with trained handlers.', del: 'By quote', max: 'By quote', icon: '🛡️', pts: ['Trained handlers', 'Temp-controlled', 'White-glove delivery'] },
  ];
  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', background: '#fff', color: NAVY, overflowX: 'hidden' }}>
      {/* TOP BAR - SEPARATED: Email in its own span, Phone in its own span */}
      <div style={{ background: NAVY, color: '#CBD5E1', fontSize: 13, padding: '8px 16px', display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>✉️ {EMAIL}</span>
        <span style={{ color: '#475569' }}>|</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>📞 {PHONE}</span>
      </div>
      {/* HEADER */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', maxWidth: 1180, margin: '0 auto', position: 'sticky', top: 0, background: '#fff', zIndex: 10 }}>
        <Logo />
        <nav style={{ display: 'flex', gap: 22, fontWeight: 600, color: '#334155', fontSize: 14 }}><span>Services</span><span>Tracking</span><span>Rates</span><span>Business</span><span>Contact</span></nav>
        <div style={{ display: 'flex', gap: 8 }}><button onClick={() => document.getElementById('track')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '10px 18px', borderRadius: 999, border: '1px solid #DCE3EC', background: '#fff', fontWeight: 700 }}>Track</button><button onClick={() => document.getElementById('ship')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '10px 18px', borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800 }}>Ship now →</button></div>
      </header>

      {/* HERO */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 20px 10px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 28, alignItems: 'center' }}>
        <div>
          <div style={{ color: ORANGE, fontWeight: 800, letterSpacing: 3, fontSize: 13 }}>● LIVE NETWORK • 14,382 SHIPMENTS IN TRANSIT</div>
          <h1 style={{ fontSize: 52, lineHeight: 1.05, fontWeight: 900, letterSpacing: -1, margin: '14px 0' }}>Ship anywhere.<br />Arrive on time.<br /><span style={{ color: ORANGE }}>Every time.</span></h1>
          <p style={{ color: MUTED, fontSize: 18, lineHeight: 1.6 }}>Premium international courier and logistics across 220+ countries. Same-day sprint, express, priority air and ocean freight — with real-time tracking from pickup to doorstep.</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
            <button onClick={() => document.getElementById('ship')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '14px 24px', borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800, fontSize: 16 }}>Create a shipment →</button>
            <button onClick={() => document.getElementById('track')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '14px 24px', borderRadius: 999, background: '#fff', border: '1px solid #CBD5E1', fontWeight: 800 }}>Track a package</button>
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 24, flexWrap: 'wrap' }}><div><b style={{ fontSize: 20 }}>220+</b><div style={{ color: MUTED, fontSize: 13 }}>Countries</div></div><div><b style={{ fontSize: 20 }}>98.7%</b><div style={{ color: MUTED, fontSize: 13 }}>On-time</div></div><div><b style={{ fontSize: 20 }}>4.9 ★</b><div style={{ color: MUTED, fontSize: 13 }}>12,400 reviews</div></div><div><b style={{ fontSize: 20 }}>24/7</b><div style={{ color: MUTED, fontSize: 13 }}>Support</div></div></div>
        </div>
        <div style={{ background: '#fff', border: '1px solid #DCE3EC', borderRadius: 24, padding: 22, boxShadow: '0 20px 40px rgba(10,22,51,0.08)' }}>
          <div style={{ fontWeight: 800, fontSize: 20 }}>Get an instant rate
</div>
<div style={{ display: 'grid', gap: 10, marginTop: 14 }}>
<input value={quote.from} onChange={e => setQuote({ ...quote, from: e.target.value })} placeholder="From" style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
<input value={quote.to} onChange={e => setQuote({ ...quote, to: e.target.value })} placeholder="To" style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
<input value={quote.weight} onChange={e => setQuote({ ...quote, weight: e.target.value })} placeholder="Weight kg" style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
<select value={quote.service} onChange={e => setQuote({ ...quote, service: e.target.value })} style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }}><option>Meridian Sprint</option><option>Meridian Express</option><option>Meridian Priority</option></select>
<button onClick={doQuote} style={{ padding: 13, borderRadius: 999, background: NAVY, color: '#fff', border: 'none', fontWeight: 800 }}>Calculate rate →</button>
{quotePrice !== null && <div style={{ background: LIGHT, padding: 14, borderRadius: 12, fontWeight: 800, textAlign: 'center' }}>Estimated: ${quotePrice} • {quote.service}</div>}
</div>
</div>
</section>

<section id="track" style={{ maxWidth: 1180, margin: '20px auto', padding: '0 20px' }}>
<div style={{ background: NAVY, borderRadius: 24, padding: 26, color: '#fff' }}>
<div style={{ fontWeight: 800, fontSize: 22 }}>Track your package</div>
<div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
<input value={trackId} onChange={e => setTrackId(e.target.value)} placeholder="Enter tracking ID e.g. MRX 4827..." style={{ flex: 1, minWidth: 220, padding: 13, borderRadius: 999, border: 'none' }} />
<button onClick={() => doTrack()} style={{ padding: '13px 24px', borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800 }}>Track →</button>
</div>
{trackError && <p style={{ color: '#FCA5A5' }}>{trackError}</p>}
{trackResult && <div style={{ background: '#fff', color: NAVY, borderRadius: 16, padding: 18, marginTop: 16 }}><b>{trackResult.id}</b><div>{trackResult.from} → {trackResult.to} • {trackResult.status} • ETA: {trackResult.eta}</div>{trackResult.history.map((h, i) => <div key={i} style={{ padding: '8px 0', borderTop: '1px solid #EEF2F7' }}>{h.t} — {h.d} • {h.loc}</div>)}</div>}
<p style={{ color: '#CBD5E1', fontSize: 13, marginTop: 12 }}>Try: MRX 4827 9913 5567 or MRX 1193 0045 7821</p>
</div>
</section>

<section style={{ maxWidth: 1180, margin: '20px auto', padding: '0 20px' }}>
<h2 style={{ fontSize: 30, fontWeight: 900 }}>Our Services</h2>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 14, marginTop: 14 }}>
{services.map(s => <div key={s.t} style={{ border: '1px solid #DCE3EC', borderRadius: 20, padding: 20 }}><div style={{ fontSize: 28 }}>{s.icon}</div><div style={{ fontWeight: 900, fontSize: 19, marginTop: 8 }}>{s.t}</div><div style={{ color: ORANGE, fontWeight: 700, fontSize: 13 }}>{s.s}</div><p style={{ color: MUTED }}>{s.d}</p><div style={{ fontWeight: 700, fontSize: 13 }}>Delivery: {s.del} • Max: {s.max}</div></div>)}
</div>
</section>

<section id="ship" style={{ maxWidth: 1180, margin: '20px auto', padding: '0 20px' }}>
<div style={{ background: LIGHT, borderRadius: 24, padding: 24 }}>
<h2 style={{ fontSize: 28, fontWeight: 900 }}>Create a shipment</h2>
<div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
<input placeholder="Your name" value={create.name} onChange={e => setCreate({ ...create, name: e.target.value })} style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
<input placeholder="From" value={create.from} onChange={e => setCreate({ ...create, from: e.target.value })} style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
<input placeholder="To" value={create.to} onChange={e => setCreate({ ...create, to: e.target.value })} style={{ padding: 12, borderRadius: 10, border: '1px solid #CBD5E1' }} />
<button onClick={doCreate} style={{ padding: 14, borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800 }}>Create shipment →</button>
{createdId && <div style={{ fontWeight: 800 }}>Your tracking ID: {createdId}</div>}
</div>
</div>
</section>

<footer style={{ background: NAVY, color: '#CBD5E1', marginTop: 30, padding: '30px 20px' }}>
<div style={{ maxWidth: 1180, margin: '0 auto' }}><Logo light={true} /><div style={{ marginTop: 18 }}><ContactRow /></div><p style={{ marginTop: 16, fontSize: 13 }}>© Meridian Express Globals • Move what matters, across the world.</p></div>
</footer>
</div>
);
}