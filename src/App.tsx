import React, { useState, useEffect } from 'react';
const NAVY = '#0A1633';
const ORANGE = '#FF5A00';
const LIGHT = '#EEF2F7';
const MUTED = '#5B6B85';
const BORDER = '1px solid #DCE3EC';
const EMAIL = 'meridianexpressglobals@gmail.com';
const PHONE = '+1 (262) 374-5619';
const ADDRESS = '1200 Harbor Boulevard, Suite 450, Milwaukee, WI 53202';
type Hist = { t: string; d: string; loc: string };
type Shipment = { id: string; from: string; to: string; status: string; eta: string; service: string; weight: string; history: Hist[] };
type User = { name: string; email: string; pass: string; role: string };
const SAMPLES: Shipment[] = [
{ id: 'MRX 4827 9913 5567', from: 'Milwaukee, WI', to: 'Toronto, Canada', status: 'In transit', eta: 'Thu, Dec 18 - by 10:30 AM', service: 'Meridian Express', weight: '2.4 kg', history: [{ t: 'Dec 15, 9:12 AM', d: 'Departed Milwaukee sort facility', loc: 'Milwaukee, WI' }, { t: 'Dec 14, 6:40 PM', d: 'Arrived at sort facility', loc: 'Milwaukee, WI' }, { t: 'Dec 14, 11:02 AM', d: 'Picked up by courier', loc: 'Milwaukee, WI' }] },
{ id: 'MRX 1193 0045 7821', from: 'Chicago, IL', to: 'London, UK', status: 'Delivered', eta: 'Delivered Dec 12', service: 'Meridian Priority', weight: '5.0 kg', history: [{ t: 'Dec 12, 2:15 PM', d: 'Delivered - Signed by J. Cooper', loc: 'London, UK' }, { t: 'Dec 11, 8:00 AM', d: 'Out for delivery', loc: 'London, UK' }] },
{ id: 'MRX 7745 0021 3390', from: 'Milwaukee, WI', to: 'Austin, TX', status: 'Label created', eta: 'Pickup scheduled', service: 'Meridian Sprint', weight: '1.2 kg', history: [{ t: 'Dec 15, 8:00 AM', d: 'Label created', loc: 'Milwaukee, WI' }] },
];
function Logo({ light = false }: { light?: boolean }) {
return (
<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
<div style={{ width: 44, height: 44, borderRadius: 12, background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
<div style={{ fontWeight: 900, fontSize: 20, lineHeight: 1, textAlign: 'center' }}>
<div style={{ color: ORANGE }}>▬</div>
<div style={{ color: '#fff', marginTop: -4 }}>▬</div>
</div>
</div>
<div style={{ lineHeight: 1 }}>
<div style={{ fontWeight: 900, fontSize: 24, color: light ? '#fff' : NAVY }}>Meridian</div>
<div style={{ fontSize: 11, letterSpacing: 4, color: '#2B4A7A', fontWeight: 700, marginTop: 3 }}>EXPRESS</div>
</div>
</div>
);
}
export default function App() {
const [isAdmin, setIsAdmin] = useState(window.location.hash.includes('admin'));
const [trackId, setTrackId] = useState('');
const [trackResult, setTrackResult] = useState<Shipment | null>(null);
const [trackError, setTrackError] = useState('');
const [shipments, setShipments] = useState<Shipment[]>(() => {
try { const v = JSON.parse(localStorage.getItem('mx_shipments') || 'null'); return v || SAMPLES; } catch { return SAMPLES; }
});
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
useEffect(() => { const f = () => setIsAdmin(window.location.hash.includes('admin')); window.addEventListener('hashchange', f); return () => window.removeEventListener('hashchange', f); }, []);
useEffect(() => { localStorage.setItem('mx_shipments', JSON.stringify(shipments)); }, [shipments]);
useEffect(() => { localStorage.setItem('mx_users', JSON.stringify(users)); }, [users]);
useEffect(() => { localStorage.setItem('mx_me', JSON.stringify(me)); }, [me]);
const doTrack = (id?: string) => {
const q = (id || trackId).trim().toUpperCase();
const found = shipments.find((s) => s.id.toUpperCase() === q || s.id.replace(/\s/g, '') === q.replace(/\s/g, ''));
if (found) { setTrackResult(found); setTrackError(''); } else { setTrackResult(null); setTrackError('No shipment found for ' + q + '. Try a sample below.'); }
};
const doQuote = () => {
let base = 28; if (quote.service === 'Meridian Sprint') base = 18; if (quote.service === 'Meridian Priority') base = 42;
const p = base + parseFloat(quote.weight || '0') * 6.5; setQuotePrice(Math.round(p * 100) / 100);
};
const doCreate = () => {
const r = () => Math.floor(1000 + Math.random() * 9000);
const id = 'MRX ' + r() + ' ' + r() + ' ' + r();
const s: Shipment = { id, from: create.from || 'Milwaukee, WI', to: create.to || 'Toronto, Canada', status: 'Label created', eta: 'Pickup scheduled', service: 'Meridian Express', weight: '2.0 kg', history: [{ t: 'Just now', d: 'Label created', loc: create.from || 'Milwaukee, WI' }] };
setShipments([s, ...shipments]); setCreatedId(id); setTrackId(id);
};
const doAuth = () => {
if (authMode === 'signup') {
if (!auth.name || !auth.email || !auth.pass) { setAuthMsg('Fill all fields'); return; }
if (users.find((u) => u.email === auth.email)) { setAuthMsg('Account exists - login'); return; }
const role = users.length === 0 ? 'Admin' : 'Customer'; const u = { ...auth, role }; setUsers([...users, u]); setMe(u); setAuthMsg('Account created as ' + role);
} else {
const u = users.find((x) => x.email === auth.email && x.pass === auth.pass);
if (!u) { setAuthMsg('Wrong email / password'); return; } setMe(u); setAuthMsg('Welcome back, ' + u.name);
}
};
const inputStyle = { width: '100%', padding: 13, borderRadius: 12, border: BORDER, marginTop: 6 } as React.CSSProperties;
const labelStyle = { fontSize: 12, fontWeight: 800, color: '#2B4A7A' } as React.CSSProperties;
const btnOrange = { padding: '14px 24px', borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800, fontSize: 16 } as React.CSSProperties;
if (isAdmin) {
if (!me) {
return (
<div style={{ minHeight: '100vh', background: LIGHT, padding: 20 }}>
<div style={{ maxWidth: 440, margin: '40px auto', background: '#fff', borderRadius: 20, padding: 28, border: BORDER }}>
<Logo />
<h1 style={{ color: NAVY, fontSize: 28 }}>Admin Login</h1>
<p style={{ color: MUTED }}>First account becomes Admin / Owner.</p>
<div style={{ display: 'flex', gap: 8, margin: '16px 0' }}>
<button onClick={() => setAuthMode('login')} style={{ flex: 1, padding: 12, borderRadius: 999, border: BORDER, background: authMode === 'login' ? NAVY : '#fff', color: authMode === 'login' ? '#fff' : NAVY, fontWeight: 700 }}>Login</button>
<button onClick={() => setAuthMode('signup')} style={{ flex: 1, padding: 12, borderRadius: 999, border: BORDER, background: authMode === 'signup' ? ORANGE : '#fff', color: authMode === 'signup' ? '#fff' : NAVY, fontWeight: 700 }}>Create Account</button>
</div>
{authMode === 'signup' && (<input placeholder="Full name" value={auth.name} onChange={(e) => setAuth({ ...auth, name: e.target.value })} style={{ width: '100%', padding: 13, borderRadius: 12, border: BORDER, marginBottom: 10 }} />)}
<input placeholder="Email" value={auth.email} onChange={(e) => setAuth({ ...auth, email: e.target.value })} style={{ width: '100%', padding: 13, borderRadius: 12, border: BORDER, marginBottom: 10 }} />
<input type="password" placeholder="Password" value={auth.pass} onChange={(e) => setAuth({ ...auth, pass: e.target.value })} style={{ width: '100%', padding: 13, borderRadius: 12, border: BORDER, marginBottom: 12 }} />
<button onClick={doAuth} style={{ width: '100%', ...btnOrange }}>Continue</button>
{authMsg && <p style={{ textAlign: 'center', fontWeight: 700 }}>{authMsg}</p>}
<p style={{ textAlign: 'center' }}><a href="#" onClick={() => { window.location.hash = ''; setIsAdmin(false); }}>Back to public site</a></p>
</div>
</div>
);
}
return (
<div style={{ minHeight: '100vh', background: LIGHT, padding: 16 }}>
<div style={{ maxWidth: 1100, margin: '0 auto' }}>
<div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
<Logo />
<div><b>{me.name}</b> - {me.role} <button onClick={() => setMe(null)} style={{ marginLeft: 8, padding: '8px 14px', borderRadius: 999, border: BORDER, background: '#fff' }}>Logout</button></div>
</div>
<h1 style={{ color: NAVY, fontSize: 32 }}>Admin Dashboard</h1>
<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
{(['overview', 'shipments', 'users'] as const).map((t) => (<button key={t} onClick={() => setAdminTab(t)} style={{ padding: '10px 18px', borderRadius: 999, border: BORDER, background: adminTab === t ? NAVY : '#fff', color: adminTab === t ? '#fff' : NAVY, fontWeight: 700 }}>{t}</button>))}
</div>
{adminTab === 'overview' && (
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14, marginTop: 16 }}>
{[{ l: 'Total shipments', v: shipments.length }, { l: 'In transit', v: shipments.filter((s) => s.status === 'In transit').length }, { l: 'Delivered', v: shipments.filter((s) => s.status === 'Delivered').length }, { l: 'Users', v: users.length }].map((c) => (
<div key={c.l} style={{ background: '#fff', borderRadius: 16, padding: 20, border: BORDER }}>
<div style={{ color: MUTED, fontSize: 13, fontWeight: 700 }}>{c.l}</div>
<div style={{ fontSize: 32, fontWeight: 900, color: NAVY }}>{c.v}</div>
</div>
))}
</div>
)}
{adminTab === 'shipments' && (
<div style={{ background: '#fff', borderRadius: 16, padding: 20, marginTop: 16, border: BORDER }}>
<h3 style={{ color: NAVY }}>Add / Update Shipment</h3>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 10 }}>
<input placeholder="Tracking ID e.g. MRX 1234..." value={newShip.id} onChange={(e) => setNewShip({ ...newShip, id: e.target.value })} style={{ padding: 12, borderRadius: 10, border: BORDER }} />
<input placeholder="To (City, Country)" value={newShip.to} onChange={(e) => setNewShip({ ...newShip, to: e.target.value })} style={{ padding: 12, borderRadius: 10, border: BORDER }} />
<select value={newShip.status} onChange={(e) => setNewShip({ ...newShip, status: e.target.value })} style={{ padding: 12, borderRadius: 10, border: BORDER }}>
<option>Label created</option><option>In transit</option><option>Out for delivery</option><option>Delivered</option><option>On hold</option>
</select>
<input placeholder="ETA" value={newShip.eta} onChange={(e) => setNewShip({ ...newShip, eta: e.target.value })} style={{ padding: 12, borderRadius: 10, border: BORDER }} />
</div>
<button onClick={() => {
if (!newShip.id || !newShip.to) return;
const ex = shipments.find((s) => s.id === newShip.id);
if (ex) { setShipments(shipments.map((s) => { if (s.id !== newShip.id) return s; return { ...s, status: newShip.status, to: newShip.to, eta: newShip.eta || s.eta, history: [{ t: 'Just now', d: newShip.status, loc: newShip.to }, ...s.history] }; })); }
else { setShipments([{ id: newShip.id, from: newShip.from, to: newShip.to, status: newShip.status, eta: newShip.eta || 'Updating...', service: newShip.service, weight: newShip.weight, history: [{ t: 'Just now', d: newShip.status, loc: newShip.to }] }, ...shipments]); }
}} style={{ marginTop: 12, ...btnOrange }}>Save Shipment</button>
<div style={{ marginTop: 16 }}>
{shipments.map((s) => (<div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: BORDER, flexWrap: 'wrap' }}><div><b>{s.id}</b><div style={{ color: MUTED, fontSize: 13 }}>{s.from} to {s.to}</div></div><span style={{ background: '#FFF1E6', padding: '6px 12px', borderRadius: 999, fontWeight: 700, fontSize: 13 }}>{s.status}</span></div>))}
</div>
</div>
)}
{adminTab === 'users' && (
<div style={{ background: '#fff', borderRadius: 16, padding: 20, marginTop: 16, border: BORDER }}>
<h3 style={{ color: NAVY }}>Users ({users.length})</h3>
{users.map((u) => (<div key={u.email} style={{ padding: '10px 0', borderTop: BORDER }}><b>{u.name}</b> - {u.email} - <span style={{ color: ORANGE, fontWeight: 700 }}>{u.role}</span></div>))}
{users.length === 0 && <p style={{ color: MUTED }}>No users yet.</p>}
</div>
)}
<p style={{ textAlign: 'center', marginTop: 20 }}><a href="#" onClick={() => { window.location.hash = ''; setIsAdmin(false); }}>Back to public site</a></p>
</div>
</div>
);
}
const services = [
{ t: 'Meridian Sprint', s: 'Same-day, point-to-point', d: 'Dedicated courier for urgent documents and high-value parcels.', del: 'Same day', max: '25 kg', icon: '⚡', pts: ['Dedicated courier', 'Live GPS tracking', 'Proof of delivery'] },
{ t: 'Meridian Express', s: '1-3 days, domestic + intl', d: 'Flagship door-to-door service with full tracking and fast customs.', del: '1-3 days', max: '70 kg', icon: '📦', pts: ['Door-to-door', 'Customs handled', 'Insurance included'] },
{ t: 'Meridian Priority', s: 'Next flight out', d: 'Time-critical air freight on the next available flight.', del: 'Next flight', max: '200 kg', icon: '✈️', pts: ['Next-flight booking', 'Priority handling', '24/7 support'] },
{ t: 'Meridian Freight', s: 'Ocean + air freight', d: 'FCL / LCL ocean and consolidated air for bulk and pallets.', del: '5-25 days', max: '10,000 kg', icon: '🚢', pts: ['FCL and LCL', 'Pallet and project cargo', 'Port-to-door'] },
{ t: 'Meridian E-Commerce', s: 'For online stores', d: 'Fulfilment, returns and cross-border checkout for stores.', del: '2-5 days', max: '30 kg', icon: '🛒', pts: ['API + plugins', 'Returns portal', 'Branded tracking'] },
{ t: 'Meridian Special', s: 'White-glove and secure', d: 'Temperature-controlled, fragile, art and high-value moves.', del: 'By quote', max: 'By quote', icon: '🛡️', pts: ['Trained handlers', 'Temp-controlled', 'White-glove delivery'] },
];
return (
<div style={{ fontFamily: 'system-ui, sans-serif', background: '#fff', color: NAVY }}>
<div style={{ background: NAVY, color: '#CBD5E1', fontSize: 13, padding: '8px 16px', display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
<span>✉️ {EMAIL}</span><span style={{ color: '#475569' }}>|</span><span>📞 {PHONE}</span>
</div>
<header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', maxWidth: 1180, margin: '0 auto' }}>
<Logo />
<nav style={{ display: 'flex', gap: 22, fontWeight: 600, color: '#334155', fontSize: 14 }}><span>Services</span><span>Tracking</span><span>Rates</span><span>Business</span><span>Contact</span></nav>
<div style={{ display: 'flex', gap: 8 }}>
<button onClick={() => document.getElementById('track')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '10px 18px', borderRadius: 999, border: BORDER, background: '#fff', fontWeight: 700 }}>Track</button>
<button onClick={() => document.getElementById('ship')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '10px 18px', borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800 }}>Ship now</button>
</div>
</header>
<section style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 20px 10px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 28, alignItems: 'center' }}>
<div>
<div style={{ color: ORANGE, fontWeight: 800, letterSpacing: 3, fontSize: 13 }}>LIVE NETWORK - 14,382 SHIPMENTS IN TRANSIT</div>
<h1 style={{ fontSize: 52, lineHeight: 1.05, fontWeight: 900, margin: '14px 0' }}>Ship anywhere.<br />Arrive on time.<br /><span style={{ color: ORANGE }}>Every time.</span></h1>
<p style={{ color: MUTED, fontSize: 18, lineHeight: 1.6 }}>Premium international courier and logistics across 220+ countries. Same-day sprint, express, priority air and ocean freight.</p>
<div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20 }}>
<button onClick={() => document.getElementById('ship')?.scrollIntoView({ behavior: 'smooth' })} style={btnOrange}>Create a shipment</button>
<button onClick={() => document.getElementById('track')?.scrollIntoView({ behavior: 'smooth' })} style={{ padding: '14px 24px', borderRadius: 999, background: '#fff', border: BORDER, fontWeight: 800 }}>Track a package</button>
</div>
<div style={{ display: 'flex', gap: 24, marginTop: 24, flexWrap: 'wrap' }}>
<div><b style={{ fontSize: 20 }}>220+</b><div style={{ color: MUTED, fontSize: 13 }}>Countries</div></div>
<div><b style={{ fontSize: 20 }}>98.7%</b><div style={{ color: MUTED, fontSize: 13 }}>On-time</div></div>
<div><b style={{ fontSize: 20 }}>4.9</b><div style={{ color: MUTED, fontSize: 13 }}>12,400 reviews</div></div>
<div><b style={{ fontSize: 20 }}>24/7</b><div style={{ color: MUTED, fontSize: 13 }}>Support</div></div>
</div>
</div>
<div style={{ background: '#fff', border: BORDER, borderRadius: 24, padding: 22 }}>
<div style={{ fontWeight: 800, fontSize: 20 }}>Get an instant rate</div>
<p style={{ color: MUTED, margin: '6px 0 16px' }}>Transparent pricing. No hidden fees.</p>
<label style={labelStyle}>FROM</label>
<input value={quote.from} onChange={(e) => setQuote({ ...quote, from: e.target.value })} style={inputStyle} />
<label style={labelStyle}>TO</label>
<input value={quote.to} onChange={(e) => setQuote({ ...quote, to: e.target.value })} style={inputStyle} />
<div style={{ display: 'flex', gap: 10 }}>
<div style={{ flex: 1 }}><label style={labelStyle}>WEIGHT (KG)</label><input value={quote.weight} onChange={(e) => setQuote({ ...quote, weight: e.target.value })} style={inputStyle} /></div>
<div style={{ flex: 1.4 }}><label style={labelStyle}>SERVICE</label><select value={quote.service} onChange={(e) => setQuote({ ...quote, service: e.target.value })} style={inputStyle}><option>Meridian Express</option><option>Meridian Sprint</option><option>Meridian Priority</option></select></div>
</div>
<button onClick={doQuote} style={{ width: '100%', marginTop: 16, padding: 14, borderRadius: 999, background: NAVY, color: '#fff', border: 'none', fontWeight: 800 }}>Calculate rate</button>
{quotePrice !== null && (<div style={{ marginTop: 14, background: LIGHT, borderRadius: 12, padding: 14, textAlign: 'center' }}><div style={{ color: MUTED, fontSize: 13 }}>Estimated rate</div><div style={{ fontSize: 28, fontWeight: 900 }}>${quotePrice.toFixed(2)}</div><div style={{ color: MUTED, fontSize: 13 }}>{quote.from} to {quote.to}</div></div>)}
</div>
</section>
<div style={{ background: LIGHT, marginTop: 30, padding: '18px 20px', textAlign: 'center', color: MUTED, fontWeight: 700, fontSize: 13 }}>TRUSTED BY TEAMS AT - NOVATECH - HELIX - NORTHWIND - ATLAS - LUMEN - ORBITAL</div>
<section style={{ maxWidth: 1180, margin: '0 auto', padding: '50px 20px 10px' }}>
<div style={{ color: ORANGE, fontWeight: 800, letterSpacing: 3, fontSize: 13 }}>SERVICES</div>
<h2 style={{ fontSize: 38, fontWeight: 900, margin: '10px 0' }}>One partner for every urgency and scale</h2>
<p style={{ color: MUTED, fontSize: 18, maxWidth: 600, lineHeight: 1.6 }}>From same-day metro courier to ocean freight containers.</p>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 16, marginTop: 24 }}>
{services.map((s) => (
<div key={s.t} style={{ border: BORDER, borderRadius: 20, padding: 22, background: '#fff' }}>
<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
<span style={{ fontSize: 28, background: LIGHT, width: 52, height: 52, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.icon}</span>
<div><div style={{ fontWeight: 900, fontSize: 20 }}>{s.t}</div><div style={{ color: '#2B4A7A', fontWeight: 600, fontSize: 14 }}>{s.s}</div></div>
</div>
<p style={{ color: MUTED, lineHeight: 1.6, margin: '14px 0' }}>{s.d}</p>
<div style={{ display: 'flex', gap: 16, background: LIGHT, borderRadius: 12, padding: 12 }}>
<div><div style={{ fontSize: 11, fontWeight: 800 }}>DELIVERY</div><b>{s.del}</b></div>
<div><div style={{ fontSize: 11, fontWeight: 800 }}>MAX WEIGHT</div><b>{s.max}</b></div>
</div>
<div style={{ marginTop: 12 }}>{s.pts.map((p) => <div key={p} style={{ color: '#334155', margin: '6px 0' }}>✓ {p}</div>)}</div>
</div>
))}
</div>
</section>
<section id="ship" style={{ maxWidth: 1180, margin: '30px auto', padding: '0 20px' }}>
<div style={{ background: LIGHT, borderRadius: 24, padding: 26, border: BORDER }}>
<div style={{ color: ORANGE, fontWeight: 800, letterSpacing: 3, fontSize: 13 }}>CREATE A SHIPMENT</div>
<h2 style={{ fontSize: 32, fontWeight: 900, margin: '8px 0' }}>Ship in under 2 minutes</h2>
<p style={{ color: MUTED }}>Enter pickup, destination and parcel details.</p>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12, marginTop: 18 }}>
<div><label style={labelStyle}>YOUR NAME</label><input placeholder="Jane Cooper" value={create.name} onChange={(e) => setCreate({ ...create, name: e.target.value })} style={inputStyle} /></div>
<div><label style={labelStyle}>FROM</label><input placeholder="Milwaukee, WI" value={create.from} onChange={(e) => setCreate({ ...create, from: e.target.value })} style={inputStyle} /></div>
<div><label style={labelStyle}>TO</label><input placeholder="Toronto, Canada" value={create.to} onChange={(e) => setCreate({ ...create, to: e.target.value })} style={inputStyle} /></div>
<div><label style={labelStyle}>CONTENTS</label><input value={create.contents} onChange={(e) => setCreate({ ...create, contents: e.target.value })} style={inputStyle} /></div>
<div><label style={labelStyle}>LENGTH (CM)</label><input value={create.l} onChange={(e) => setCreate({ ...create, l: e.target.value })} style={inputStyle} /></div>
<div><label style={labelStyle}>WIDTH (CM)</label><input value={create.w} onChange={(e) => setCreate({ ...create, w: e.target.value })} style={inputStyle} /></div>
<div><label style={labelStyle}>HEIGHT (CM)</label><input value={create.h} onChange={(e) => setCreate({ ...create, h: e.target.value })} style={inputStyle} /></div>
</div>
<button onClick={doCreate} style={{ width: '100%', marginTop: 16, ...btnOrange }}>Create shipment</button>
{createdId && (<div style={{ marginTop: 14, background: '#fff', borderRadius: 12, padding: 14, textAlign: 'center', border: BORDER }}>Shipment created! Your tracking ID is <b>{createdId}</b></div>)}
</div>
</section>
<section id="track" style={{ maxWidth: 1180, margin: '0 auto', padding: '30px 20px' }}>
<div style={{ textAlign: 'center' }}>
<div style={{ color: ORANGE, fontWeight: 800, letterSpacing: 3 }}>TRACKING</div>
<h2 style={{ fontSize: 38, fontWeight: 900 }}>Follow every package, every step</h2>
<p style={{ color: MUTED, fontSize: 18, maxWidth: 600, margin: '0 auto', lineHeight: 1.6 }}>Real-time status from pickup to doorstep.</p>
</div>
<div style={{ maxWidth: 700, margin: '22px auto', background: '#fff', border: BORDER, borderRadius: 20, padding: 12 }}>
<input placeholder="Enter tracking ID e.g. MRX 4827 9913 5567" value={trackId} onChange={(e) => setTrackId(e.target.value)} style={{ width: '100%', padding: 15, borderRadius: 12, border: BORDER, fontSize: 16 }} />
<button onClick={() => doTrack()} style={{ width: '100%', marginTop: 10, padding: 14, borderRadius: 12, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800, fontSize: 16 }}>Track package</button>
{trackError && <p style={{ color: '#B91C1C', textAlign: 'center' }}>{trackError}</p>}
{trackResult && (
<div style={{ marginTop: 14, background: LIGHT, borderRadius: 14, padding: 16 }}>
<div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
<b>{trackResult.id}</b>
<span style={{ background: '#fff', padding: '6px 12px', borderRadius: 999, fontWeight: 800, color: ORANGE }}>{trackResult.status}</span>
</div>
<p style={{ color: MUTED }}>{trackResult.from} to {trackResult.to} - {trackResult.service} - {trackResult.weight}</p>
<p><b>ETA:</b> {trackResult.eta}</p>
{trackResult.history.map((h, i) => (
<div key={i} style={{ display: 'flex', gap: 10, padding: '8px 0', borderTop: BORDER }}>
<span style={{ color: ORANGE }}>●</span>
<div><b>{h.d}</b><div style={{ color: MUTED, fontSize: 13 }}>{h.t} - {h.loc}</div></div>
</div>
))}
</div>
)}
</div>
<div style={{ textAlign: 'center', display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
<span style={{ color: MUTED }}>Try a sample:</span>
{SAMPLES.map((s) => (<button key={s.id} onClick={() => { setTrackId(s.id); doTrack(s.id); }} style={{ padding: '8px 14px', borderRadius: 999, border: BORDER, background: '#fff', fontWeight: 700, fontSize: 13 }}>{s.id} - {s.status}</button>))}
</div>
</section>
<section style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 20px' }}>
<div style={{ background: NAVY, borderRadius: 24, padding: 28, color: '#fff', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 22 }}>
<div>
<div style={{ color: ORANGE, fontWeight: 800, letterSpacing: 3, fontSize: 13 }}>WHY MERIDIAN</div>
<h2 style={{ fontSize: 30, fontWeight: 900 }}>Built for businesses that can't miss</h2>
<p style={{ color: '#CBD5E1', lineHeight: 1.6 }}>One dashboard, one invoice, one team that answers in under an hour.</p>
</div>
{[
{ t: 'Real-time visibility', d: 'Live GPS, milestones and proof of delivery for every parcel.' },
{ t: 'Customs, handled', d: 'Paperwork, duties and clearance done for you in 220+ countries.' },
{ t: 'Human support 24/7', d: 'Real specialists on phone, email and chat - Mon-Sat 07:00-22:00.' },
].map((c) => (
<div key={c.t} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: 18 }}>
<b>{c.t}</b><p style={{ color: '#CBD5E1', lineHeight: 1.6 }}>{c.d}</p>
</div>
))}
</div>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 14, marginTop: 16 }}>
{[
{ n: 'North America', d: 'US - Canada - Mexico' },
{ n: 'Europe', d: 'UK - EU - Nordics' },
{ n: 'Asia-Pacific', d: 'China - India - AU - JP' },
{ n: 'Middle East and Africa', d: 'UAE - NG - ZA - KE' },
].map((r) => (
<div key={r.n} style={{ border: BORDER, borderRadius: 16, padding: 18 }}>
<b>{r.n}</b><div style={{ color: MUTED }}>{r.d}</div>
<div style={{ color: ORANGE, fontWeight: 800, marginTop: 8 }}>Explore</div>
</div>
))}
</div>
</section>
<section style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 20px' }}>
<div style={{ color: ORANGE, fontWeight: 800, letterSpacing: 3, fontSize: 13 }}>TESTIMONIALS</div>
<h2 style={{ fontSize: 32, fontWeight: 900 }}>Loved by operations teams worldwide</h2>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14, marginTop: 16 }}>
{[
{ q: 'Meridian cut our missed deliveries to almost zero. Tracking is actually live.', n: 'Sarah Kim', r: 'Head of Ops, Novatech' },
{ q: 'Customs used to take us days. Now it is handled before the parcel even lands.', n: 'David Osei', r: 'Founder, Atlas Supply' },
{ q: 'Their support answers in minutes. That alone is worth switching for.', n: 'Maria Lopez', r: 'Logistics Lead, Lumen' },
].map((t) => (
<div key={t.n} style={{ border: BORDER, borderRadius: 18, padding: 20 }}>
<div style={{ color: ORANGE }}>★★★★★</div>
<p style={{ lineHeight: 1.6, fontSize: 16 }}>{t.q}</p>
<b>{t.n}</b><div style={{ color: MUTED, fontSize: 13 }}>{t.r}</div>
</div>
))}
</div>
<h2 style={{ fontSize: 28, fontWeight: 900, marginTop: 36 }}>Frequently asked questions</h2>
{[
{ q: 'How fast is delivery?', a: 'Sprint is same-day in major metros. Express is 1-3 days. Priority is next-flight-out.' },
{ q: 'Do you handle customs?', a: 'Yes - duties, paperwork and clearance are handled for you in 220+ countries.' },
{ q: 'How do I track my parcel?', a: 'Enter your MRX tracking ID above. You get live milestones + proof of delivery.' },
].map((f) => (
<div key={f.q} style={{ border: BORDER, borderRadius: 14, padding: 16, marginTop: 10 }}>
<b>{f.q}</b><p style={{ color: MUTED, margin: '6px 0 0' }}>{f.a}</p>
</div>
))}
</section>
<section style={{ maxWidth: 1180, margin: '0 auto', padding: '20px 20px' }}>
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 18 }}>
<div>
<div style={{ color: ORANGE, fontWeight: 800, letterSpacing: 3 }}>CONTACT US</div>
<h2 style={{ fontSize: 34, fontWeight: 900 }}>We're here to help, any time</h2>
<p style={{ color: MUTED, fontSize: 17, lineHeight: 1.6 }}>Sales, support or general questions - we respond within one business hour.</p>
<div style={{ border: BORDER, borderRadius: 16, padding: 16, marginTop: 14, display: 'flex', gap: 14 }}>
<span style={{ background: NAVY, color: '#fff', width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>📞</span>
<div>
<div style={labelStyle}>CALL US</div>
<div style={{ fontSize: 18, fontWeight: 800 }}>{PHONE}</div>
<div style={{ color: MUTED }}>Mon-Sat - 07:00-22:00</div>
</div>
</div>
<div style={{ border: BORDER, borderRadius: 16, padding: 16, marginTop: 10, display: 'flex', gap: 14 }}>
<span style={{ background: NAVY, color: '#fff', width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>✉️</span>
<div>
<div style={labelStyle}>EMAIL</div>
<div style={{ fontSize: 15, fontWeight: 800, wordBreak: 'break-all' }}>{EMAIL}</div>
<div style={{ color: MUTED }}>We respond within one business hour</div>
</div>
</div>
<div style={{ border: BORDER, borderRadius: 16, padding: 16, marginTop: 10, display: 'flex', gap: 14 }}>
<span style={{ background: NAVY, color: '#fff', width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>📍</span>
<div>
<div style={labelStyle}>HEAD OFFICE</div>
<div style={{ fontWeight: 800 }}>{ADDRESS}</div>
<div style={{ color: MUTED }}>Milwaukee, Wisconsin, United States</div>
</div>
</div>
</div>
</div>
<div style={{ border: BORDER, borderRadius: 20, padding: 22 }}>
<h3 style={{ fontSize: 22, fontWeight: 900, margin: 0 }}>Send us a message</h3>
<p style={{ color: MUTED }}>Fill in the form and a specialist will get back to you.</p>
<label style={labelStyle}>FIRST NAME</label>
<input placeholder="Jane" style={inputStyle} />
<label style={labelStyle}>LAST NAME</label>
<input placeholder="Cooper" style={inputStyle} />
<label style={labelStyle}>WORK EMAIL</label>
<input placeholder="jane@company.com" style={inputStyle} />
<label style={labelStyle}>HOW CAN WE HELP?</label>
<textarea placeholder="Tell us about your shipping needs..." rows={3} style={inputStyle} />
<button onClick={() => setContactSent(true)} style={{ width: '100%', marginTop: 14, ...btnOrange }}>Send message</button>
{contactSent && <p style={{ textAlign: 'center', fontWeight: 700, color: NAVY }}>Message sent! We will reply within one business hour.</p>}
</div>
</div>
</section>
<div style={{ background: NAVY, color: '#fff', padding: '32px 20px', marginTop: 20 }}>
<div style={{ maxWidth: 1180, margin: '0 auto' }}>
<h2 style={{ fontSize: 28, fontWeight: 900, margin: 0 }}>Stay ahead of your shipments</h2>
<p style={{ color: '#94A3B8' }}>Service updates, product launches and logistics insights - monthly, no noise.</p>
<div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
<input placeholder="Enter your work email" style={{ flex: 1, minWidth: 220, padding: 13, borderRadius: 999, border: '1px solid #334155', background: 'transparent', color: '#fff' }} />
<button onClick={() => setSubscribed(true)} style={{ padding: '13px 22px', borderRadius: 999, background: ORANGE, color: '#fff', border: 'none', fontWeight: 800 }}>Subscribe</button>
</div>
{subscribed && <p>Subscribed! Welcome aboard.</p>}
</div>
</div>
<footer style={{ background: '#070F24', color: '#94A3B8', padding: '36px 20px' }}>
<div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 24 }}>
<div>
<Logo light />
<p style={{ lineHeight: 1.6 }}>Premium international courier and logistics. Moving what matters across 220+ countries.</p>
<div style={{ display: 'flex', flexDirection: 'column', gap: 6, color: '#F97316' }}>
<div><span>✉️ </span><span>{EMAIL}</span></div>
<div><span>📞 </span><span>{PHONE}</span></div>
<div><span>📍 </span><span>{ADDRESS}</span></div>
</div>
</div>
<div><b style={{ color: '#fff' }}>SHIPPING</b><p>Create a Shipment<br />Shipping Rates<br />Transit Times<br />Schedule a Pickup<br />International Shipping<br />Freight Shipping</p></div>
<div><b style={{ color: '#fff' }}>TRACKING</b><p>Track a Package<br />Track by Reference<br />Advanced Tracking<br />Proof of Delivery<br />Notifications</p></div>
<div><b style={{ color: '#fff' }}>BUSINESS</b><p>Enterprise Accounts<br />Integration and API<br />Warehouse and Fulfilment<br />Returns Management<br />Customs Brokerage</p></div>
<div><b style={{ color: '#fff' }}>COMPANY</b><p>Our Company<br />Sustainability<br />Careers<br />Newsroom<br />Investor Relations</p></div>
</div>
<div style={{ textAlign: 'center', marginTop: 24, fontSize: 13 }}>© 2026 Meridian Express Corporation. All rights reserved.</div>
</footer>
</div>
);
}