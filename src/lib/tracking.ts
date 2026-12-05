export type TrackingEvent = {
  label: string;
  location: string;
  time: string;
  done: boolean;
  active?: boolean;
};

export type Shipment = {
  number: string;
  status: 'In transit' | 'Delivered' | 'Label created';
  origin: string;
  destination: string;
  currentLocation: string;
  currentDetail: string;
  estimatedDelivery: string;
  progress: number;
  events: TrackingEvent[];
};

const shipments: Shipment[] = [
  {
    number: 'MRX 4827 9913 5567',
    status: 'In transit',
    origin: 'Brooklyn, NY',
    destination: 'London, United Kingdom',
    currentLocation: 'London, United Kingdom',
    currentDetail: 'Out for delivery · Driver 4 of 17 stops',
    estimatedDelivery: 'Today, 11:30',
    progress: 0.68,
    events: [
      { label: 'Order received', location: 'Online', time: 'Nov 27 · 09:12', done: true },
      { label: 'Picked up', location: 'Brooklyn, NY', time: 'Nov 27 · 14:48', done: true },
      { label: 'Departed origin hub', location: 'JFK, New York', time: 'Nov 27 · 22:05', done: true },
      { label: 'In transit — airside', location: 'Heathrow, London', time: 'Nov 28 · 06:41', done: true },
      { label: 'Out for delivery', location: 'London, United Kingdom', time: 'Nov 28 · 08:30', done: false, active: true },
      { label: 'Delivered', location: 'London, United Kingdom', time: 'Estimated 11:30', done: false },
    ],
  },
  {
    number: 'MRX 1193 0045 7821',
    status: 'Delivered',
    origin: 'Singapore',
    destination: 'Sydney, Australia',
    currentLocation: 'Sydney, Australia',
    currentDetail: 'Delivered · Signed by M. HARBOR',
    estimatedDelivery: 'Delivered Nov 25 · 14:02',
    progress: 1,
    events: [
      { label: 'Order received', location: 'Online', time: 'Nov 22 · 11:40', done: true },
      { label: 'Picked up', location: 'Singapore', time: 'Nov 22 · 16:20', done: true },
      { label: 'Departed origin hub', location: 'Changi, Singapore', time: 'Nov 22 · 23:55', done: true },
      { label: 'Arrived at destination hub', location: 'Sydney, Australia', time: 'Nov 24 · 09:18', done: true },
      { label: 'Out for delivery', location: 'Sydney, Australia', time: 'Nov 25 · 08:05', done: true },
      { label: 'Delivered', location: 'Sydney, Australia', time: 'Nov 25 · 14:02', done: true },
    ],
  },
  {
    number: 'MRX 7745 0021 3390',
    status: 'Label created',
    origin: 'Frankfurt, Germany',
    destination: 'Tokyo, Japan',
    currentLocation: 'Frankfurt, Germany',
    currentDetail: 'Shipping label created · Awaiting pickup',
    estimatedDelivery: 'Expected Dec 4 – Dec 5',
    progress: 0,
    events: [
      { label: 'Shipping label created', location: 'Frankfurt, Germany', time: 'Nov 30 · 10:03', done: true, active: true },
      { label: 'Picked up', location: 'Frankfurt, Germany', time: 'Pending', done: false },
      { label: 'Departed origin hub', location: 'Frankfurt, Germany', time: 'Pending', done: false },
      { label: 'In transit', location: '—', time: 'Pending', done: false },
      { label: 'Out for delivery', location: 'Tokyo, Japan', time: 'Pending', done: false },
      { label: 'Delivered', location: 'Tokyo, Japan', time: 'Pending', done: false },
    ],
  },
];

export function normalizeTrackingNumber(input: string): string {
  const cleaned = input.trim().toUpperCase().replace(/\s+/g, ' ');
  return cleaned;
}

export function lookupShipment(input: string): Shipment | null {
  const normalized = normalizeTrackingNumber(input);
  if (!normalized) return null;
  const digits = normalized.replace(/\D/g, '');
  return (
    shipments.find(
      (s) => s.number.replace(/\s/g, '') === normalized.replace(/\s/g, '') || s.number.replace(/\D/g, '') === digits,
    ) ?? null
  );
}

export const sampleTrackingNumber = shipments[0].number;
