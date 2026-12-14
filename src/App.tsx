import { useState, useEffect } from 'react';

// ---------- TYPES ----------
type User = { name: string; email: string; pass: string; role: 'admin' | 'customer' };

// ---------- APP ----------
export default function App() {
  const [page, setPage] = useState<'home' | 'admin'>('home');
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [msg, setMsg] = useState('');

  // Check URL: #/admin = secret admin page, anything else = public site
  useEffect(() => {
    const check = () => setPage(window.location.hash === '#/admin' ? 'admin' : 'home');
    check();
    window.addEventListener('hashchange', check);
    const saved = localStorage.getItem('meridian_user');
    if (saved) setUser(JSON.parse(saved));
    return () => window.removeEventListener('hashchange', check);
  }, []);

  const getUsers = (): User[] => {
    try { return JSON.parse(localStorage.getItem('meridian_users') || '[]'); } catch { return []; }
  };

  const handleAuth = () => {
    const users = getUsers();
    if (mode === 'signup') {
      if (!name || !email || !pass) { setMsg('Fill all fields'); return; }
      if (users.find(u => u.email === email)) { setMsg('Email already exists, please login'); return; }
      // FIRST USER EVER = ADMIN / OWNER, others = customer
      const role: 'admin' | 'customer' = users.length === 0 ? 'admin' : 'customer';
      const newUser: User = { name, email, pass, role };
      users.push(newUser);
      localStorage.setItem('meridian_users', JSON.stringify(users));
      localStorage.setItem('meridian_user', JSON.stringify(newUser));
      setUser(newUser);
      setMsg(role === 'admin' ? 'Welcome Owner! You are the Admin because you were first.' : 'Account created! Welcome.');
    } else {
      const found = users.find(u => u.email === email && u.pass === pass);
      if (!found) { setMsg('Wrong email or password'); return; }
      localStorage.setItem('meridian_user', JSON.stringify(found));
      setUser(found);
      setMsg('Welcome back, ' + found.name);
    }
  };

  const logout = () => {
    localStorage.removeItem('meridian_user');
    setUser(null);
    setMsg('Logged out');
  };

  // ---------- STYLES ----------
  const nav = { background: '#0f172a', color: 'white', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky' as const, top: 0, zIndex: 50 };
  const btn = { background: '#fbbf24', color: '#0f172a', padding: '12px 24px', borderRadius: 999, fontWeight: 'bold' as const, textDecoration: 'none', display: 'inline-block', border: 'none', cursor: 'pointer' };
  const card = { background: 'white', padding: 24, borderRadius: 16, boxShadow: '0 4px 20px rgba(0,0,0,0.08)' };
  const section = { padding: '64px 24px', maxWidth: 1000, margin: '0 auto' };
  const input = { width: '100%', padding: '12px 16px', borderRadius: 999, border: '1px solid #e2e8f0', outline: 'none', boxSizing: 'border-box' as const, marginBottom: 10 };
  const badge = (bg: string, color: string) => ({ background: bg, color, padding: '4px 12px', borderRadius: 999, fontSize: 12, fontWeight: 'bold' as const });

  // ---------- SECRET ADMIN PAGE - NO LINK FROM PUBLIC SITE ----------
  if (page === 'admin') {
    // If not logged in, show admin login/signup
    if (!user) {
      return (
        <div style={{ fontFamily: 'Arial, sans-serif', background: '#0f172a', minHeight: '100vh', color: 'white', padding: '40px 20px', textAlign: 'center' }}>
          <h1>Meridian Express — Admin Login</h1>
          <p style={{ color: '#94a3b8' }}>Secret page. First person to create an account becomes the Owner / Admin.</p>
          <div style={{ ...card, color: '#0f172a', maxWidth: 400, margin: '24px auto', textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <button onClick={() => setMode('login')} style={{ ...btn, flex: 1, background: mode === 'login' ? '#fbbf24' : '#e2e8f0' }}>Login</button>
              <button onClick={() => setMode('signup')} style={{ ...btn, flex: 1, background: mode === 'signup' ? '#fbbf24' : '#e2e8f0' }}>Create Account</button>
            </div>
            {mode === 'signup' && <input style={input} placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />}
            <input style={input} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input style={input} placeholder="Password" type="password" value={pass} onChange={e => setPass(e.target.value)} />
            <button onClick={handleAuth} style={{ ...btn, width: '100%' }}>{mode === 'login' ? 'Login as Admin' : 'Create Admin Account'}</button>
            {msg && <p style={{ textAlign: 'center', color: '#dc2626' }}>{msg}</p>}
            <p style={{ fontSize: 12, color: '#64748b', textAlign: 'center' }}>Tip: If this is the very first account, it will automatically become Admin.</p>
            <div style={{ textAlign: 'center', marginTop: 12 }}><a href="#" onClick={() => { window.location.hash = ''; }} style={{ color: '#0f172a' }}>← Back to public site</a></div>
          </div>
        </div>
      );
    }
    // Logged in but NOT admin -> block
    if (user.role !== 'admin') {
      return (
        <div style={{ fontFamily: 'Arial, sans-serif', background: '#0f172a', minHeight: '100vh', color: 'white', padding: '40px 20px', textAlign: 'center' }}>
          <h1>Access Denied</h1>
          <p>You are logged in as {user.name} (Customer). Only the Owner / Admin can see this page.</p>
          <button onClick={logout} style={btn}>Logout</button>
          <div style={{ marginTop: 16 }}><a href="#" onClick={() => { window.location.hash = ''; }} style={{ color: 'white' }}>Back to public site</a></div>
        </div>
      );
    }
    // Logged in AS admin -> show full admin dashboard
    return (
      <div style={{ fontFamily: 'Arial, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
        <header style={nav}>
          <div style={{ fontWeight: 'bold' }}>MERIDIAN <span style={{ color: '#fbbf24' }}>ADMIN</span></div>
          <div style={{ fontSize: 14 }}>Hi, {user.name} (Owner) <button onClick={logout} style={{ ...btn, padding: '8px 16px', marginLeft: 12 }}>Logout</button></div>
        </header>
        <div style={section}>
          <h1 style={{ textAlign: 'center' }}>Admin Dashboard — Owner Only</h1>
          <p style={{ textAlign: 'center', color: '#64748b' }}>Manage all customers, shipments & revenue</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginTop: 24 }}>
            <div style={card}><div style={{ color: '#64748b' }}>Total Revenue</div><div style={{ fontSize: 28, fontWeight: 'bold' }}>₦12.4M</div></div>
            <div style={card}><div style={{ color: '#64748b' }}>Total Customers</div><div style={{ fontSize: 28, fontWeight: 'bold' }}>1,240</div></div>
            <div style={card}><div style={{ color: '#64748b' }}>All Shipments</div><div style={{ fontSize: 28, fontWeight: 'bold' }}>3,842</div></div>
            <div style={card}><div style={{ color: '#64748b' }}>Pending Approval</div><div style={{ fontSize: 28, fontWeight: 'bold', color: '#dc2626' }}>18</div></div>
          </div>
          <div style={{ ...card, marginTop: 16, padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #e2e8f0', fontWeight: 'bold' }}>All Shipments — Admin View</div>
            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0' }}><span>MX-88425 — Kehinde O. — Lagos → USA</span><span style={badge('#fef3c7', '#92400e')}>AWAITING APPROVAL</span></div>
            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0' }}><span>MX-88424 — Ada E. — Abuja → UK</span><span style={badge('#dcfce7', '#166534')}>APPROVED</span></div>
            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between' }}><span>MX-88423 — Chidi N. — PH → Canada</span><span style={badge('#fee2e2', '#991b1b')}>ON HOLD</span></div>
          </div>
          <div style={{ textAlign: 'center', marginTop: 20 }}><a href="#" onClick={() => { window.location.hash = ''; }} style={btn}>Back to Public Site</a></div>
        </div>
      </div>
    );
  }

  // ---------- PUBLIC SITE - NO ADMIN LINK HERE ----------
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: 'white', color: '#0f172a' }}>
      <header style={nav}>
        <div style={{ fontWeight: 'bold', fontSize: 20 }}>MERIDIAN <span style={{ color: '#fbbf24' }}>EXPRESS</span></div>
        <nav style={{ display: 'flex', gap: 20, fontSize: 14 }}>
          <a href="#home" style={{ color: 'white', textDecoration: 'none' }}>Home</a>
          <a href="#dashboard" style={{ color: 'white', textDecoration: 'none' }}>My Dashboard</a>
          <a href="#services" style={{ color: 'white', textDecoration: 'none' }}>Services</a>
          <a href="#tracking" style={{ color: 'white', textDecoration: 'none' }}>Tracking</a>
        </nav>
        <div>
          {user ? <span style={{ fontSize: 14 }}>Hi, {user.name} <button onClick={logout} style={{ ...btn, padding: '8px 16px', marginLeft: 8 }}>Logout</button></span> : <a href="#login" style={btn}>Login / Signup</a>}
        </div>
      </header>

      <section id="home" style={{ background: '#0f172a', color: 'white', textAlign: 'center', padding: '80px 24px' }}>
        <h1 style={{ fontSize: 48, lineHeight: 1.1, margin: 0 }}>Fast, Reliable<br />Global Logistics</h1>
        <p style={{ color: '#cbd5e1', maxWidth: 600, margin: '16px auto' }}>From Lagos to the world. Air freight, sea freight, road haulage, customs clearance and door-to-door delivery.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24 }}>
          <a href="#tracking" style={btn}>Track Package</a>
          <a href="#dashboard" style={{ ...btn, background: 'transparent', color: 'white', border: '1px solid white' }}>My Dashboard</a>
        </div>
      </section>

      <section id="dashboard" style={{ background: '#f8fafc' }}>
        <div style={section}>
          <h2 style={{ fontSize: 32, textAlign: 'center', margin: 0 }}>Main Dashboard — Customer</h2>
          <p style={{ textAlign: 'center', color: '#64748b' }}>{user ? `Welcome, ${user.name}` : 'Login to see your shipments'}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 16, marginTop: 24 }}>
            <div style={card}><div style={{ color: '#64748b', fontSize: 14 }}>Total Shipments</div><div style={{ fontSize: 32, fontWeight: 'bold' }}>128</div></div>
            <div style={card}><div style={{ color: '#64748b', fontSize: 14 }}>In Transit</div><div style={{ fontSize: 32, fontWeight: 'bold', color: '#f59e0b' }}>24</div></div>
            <div style={card}><div style={{ color: '#64748b', fontSize: 14 }}>Delivered</div><div style={{ fontSize: 32, fontWeight: 'bold', color: '#16a34a' }}>98</div></div>
            <div style={card}><div style={{ color: '#64748b', fontSize: 14 }}>Pending</div><div style={{ fontSize: 32, fontWeight: 'bold', color: '#dc2626' }}>6</div></div>
          </div>
          <div style={{ ...card, marginTop: 16, padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #e2e8f0', fontWeight: 'bold' }}>My Recent Shipments</div>
            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0' }}><span>MX-88421 — Lagos → London</span><span style={badge('#fef3c7', '#92400e')}>IN TRANSIT</span></div>
            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #e2e8f0' }}><span>MX-88420 — Abuja → New York</span><span style={badge('#dcfce7', '#166534')}>DELIVERED</span></div>
            <div style={{ padding: '16px 24px', display: 'flex', justifyContent: 'space-between' }}><span>MX-88419 — Port Harcourt → Dubai</span><span style={badge('#dbeafe', '#1e40af')}>PROCESSING</span></div>
          </div>
        </div>
      </section>

      <section id="login" style={{ background: 'white' }}>
        <div style={{ ...section, maxWidth: 420, textAlign: 'center' }}>
          <h2>Login / Create Account</h2>
          <p style={{ color: '#64748b', fontSize: 14 }}>Customers: create an account to track. Owner: use the secret admin link, not this one.</p>
          <div style={{ ...card, textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <button onClick={() => setMode('login')} style={{ ...btn, flex: 1, background: mode === 'login' ? '#fbbf24' : '#e2e8f0' }}>Login</button>
              <button onClick={() => setMode('signup')} style={{ ...btn, flex: 1, background: mode === 'signup' ? '#fbbf24' : '#e2e8f0' }}>Signup</button>
            </div>
            {mode === 'signup' && <input style={input} placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />}
            <input style={input} placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input style={input} placeholder="Password" type="password" value={pass} onChange={e => setPass(e.target.value)} />
            <button onClick={handleAuth} style={{ ...btn, width: '100%' }}>{mode === 'login' ? 'Login' : 'Create Account'}</button>
            {msg && <p style={{ textAlign: 'center' }}>{msg}</p>}
          </div>
        </div>
      </section>

      <section id="services"><div style={section}>
        <h2 style={{ fontSize: 32, textAlign: 'center', margin: 0 }}>Our Services</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginTop: 24 }}>
          <div style={{ ...card, background: '#0f172a', color: 'white' }}><h3>✈️ Air Freight</h3><p style={{ color: '#cbd5e1', fontSize: 14 }}>Express air cargo worldwide in 3-7 days.</p></div>
          <div style={{ ...card, background: '#0f172a', color: 'white' }}><h3>🚢 Sea Freight</h3><p style={{ color: '#cbd5e1', fontSize: 14 }}>Affordable container shipping for bulk goods.</p></div>
          <div style={{ ...card, background: '#0f172a', color: 'white' }}><h3>🚚 Road Haulage</h3><p style={{ color: '#cbd5e1', fontSize: 14 }}>Nationwide pickup and door-to-door delivery.</p></div>
        </div>
      </div></section>

      <section id="tracking" style={{ background: '#fbbf24', textAlign: 'center', padding: '64px 24px' }}>
        <h2 style={{ fontSize: 32, margin: 0 }}>Track Your Shipment</h2>
        <p>Enter your tracking number e.g. MX-88421</p>
        <div style={{ maxWidth: 420, margin: '24px auto 0', display: 'flex', gap: 8 }}>
          <input placeholder="MX-..." style={{ flex: 1, padding: '12px 16px', borderRadius: 999, border: 'none', outline: 'none' }} />
          <button style={{ background: '#0f172a', color: 'white', padding: '12px 24px', borderRadius: 999, fontWeight: 'bold', border: 'none' }}>Track</button>
        </div>
      </section>

      <footer style={{ background: '#0f172a', color: 'white', textAlign: 'center', padding: '48px 24px' }}>
        <h2 style={{ margin: 0 }}>Meridian Express Globals</h2>
        <p style={{ color: '#94a3b8', fontSize: 14 }}>Lagos • Abuja • Port Harcourt • Worldwide</p>
        <p style={{ color: '#64748b', fontSize: 12, marginTop: 24 }}>© 2026 Meridian Express Globals. All rights reserved.</p>
      </footer>
    </div>
  );
}