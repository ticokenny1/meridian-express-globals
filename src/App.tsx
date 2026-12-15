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
  const [shipments, setShipments] = useState