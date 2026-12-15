import React, { useState } from 'react';

const NAVY = '#0A1A3A';
const GOLD = '#C9A227';

export default function App() {
  const [page, setPage] = useState('home');
  const [sent, setSent] = useState(false);

  return (
    <div style={{ fontFamily: 'sans-serif', margin: 0, background: '#fff', color: NAVY }}>
      <header style={{ background: NAVY, color: '#fff', padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ color: GOLD }}>OLUWALANA</strong>
        <nav style={{ display: 'flex', gap: 16 }}>
          <button onClick={() => setPage('home')} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>Home</button>
          <button onClick={() => setPage('shop')} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>Shop</button>
          <button onClick={() => setPage('contact')} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>Contact</button>
        </nav>
      </header>

      <main style={{ padding: 20, maxWidth: 900, margin: '0 auto' }}>
        {page === 'home' && (
          <section>
            <h1>Welcome to Oluwalana</h1>
            <p>Quality pieces, made with care.</p>
            <button onClick={() => setPage('shop')} style={{ background: GOLD, border: 'none', padding: '12px 20px', cursor: 'pointer' }}>Shop Now</button>
          </section>
        )}

        {page === 'shop' && (
          <section>
            <h1>Shop</h1>
            <p>Our products will appear here.</p>
          </section>
        )}

        {page === 'contact' && (
          <section>
            <h1>Contact Us</h1>
            {sent ? (
              <p>Message sent! Thank you.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <input required placeholder="Your name" style={{ display: 'block', width: '100%', padding: 12, marginBottom: 10 }} />
                <input required placeholder="Your email" style={{ display: 'block', width: '100%', padding: 12, marginBottom: 10 }} />
                <textarea required placeholder="Your message" style={{ display: 'block', width: '100%', padding: 12, marginBottom: 10 }} />
                <button type="submit" style={{ background: GOLD, border: 'none', padding: '12px 20px', cursor: 'pointer' }}>Send Message</button>
              </form>
            )}
          </section>
        )}
      </main>

      <footer style={{ background: NAVY, color: '#fff', padding: 20, textAlign: 'center' }}>
        <p>© 2026 Oluwalana. All rights reserved.</p>
      </footer>
    </div>
  );
}