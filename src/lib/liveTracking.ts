import { supabase } from '@/lib/supabase';
import type { Shipment, TrackingEvent } from '@/lib/tracking';

export type LiveShipment = {
  id: string;
  trackingNumber: string;
  status: string;
  service: string;
  origin: string;
  destination: string;
  currentLocation: string;
  currentDetail: string;
  estimatedDelivery: string;
  progress: number;
  events: TrackingEvent[];
};

type DbShipment = {
  id: string;
  tracking_number: string;
  status: string;
  service: string;
  origin_city: string;
  origin_country: string;
  dest_city: string;
  dest_country: string;
  created_at: string;
  tracking_events?: DbEvent[] | null;
};

type DbEvent = {
  id: string;
  label: string;
  location: string;
  detail: string | null;
  lat: number | null;
  lon: number | null;
  created_at: string;
};

const STATUS_ORDER = ['Label created', 'Picked up', 'In transit', 'Delivered'];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export async function fetchLiveShipment(trackingNumber: string): Promise<LiveShipment | null> {
  const cleaned = trackingNumber.trim().toUpperCase().replace(/\s+/g, ' ');
  const digits = cleaned.replace(/\D/g, '');

  const query = supabase
    .from('shipments')
    .select(
      `id, tracking_number, status, service, origin_city, origin_country,
       dest_city, dest_country, created_at,
       tracking_events (id, label, location, detail, lat, lon, created_at)`,
    )
    .order('created_at', { ascending: true });

  const { data, error } = await query;
  if (error || !data) return null;

  const match = (data as DbShipment[]).find((s) => {
    const norm = s.tracking_number.toUpperCase().replace(/\s+/g, ' ');
    return norm === cleaned || norm.replace(/\D/g, '') === digits;
  });
  if (!match) return null;

  const rawEvents = (match.tracking_events ?? []).sort((a, b) => a.created_at.localeCompare(b.created_at));

  const events: TrackingEvent[] = rawEvents.map((ev) => ({
    label: ev.label,
    location: ev.location,
    time: fmtDate(ev.created_at),
    done: true,
  }));

  const origin = `${match.origin_city}, ${match.origin_country}`;
  const destination = `${match.dest_city}, ${match.dest_country}`;
  const lastEvent = rawEvents[rawEvents.length - 1];
  const statusIdx = STATUS_ORDER.indexOf(match.status);

  return {
    id: match.id,
    trackingNumber: match.tracking_number,
    status: match.status,
    service: match.service,
    origin,
    destination,
    currentLocation: lastEvent?.location ?? match.origin_city,
    currentDetail: lastEvent ? `${lastEvent.label} · ${lastEvent.location}` : 'Awaiting first scan',
    estimatedDelivery: lastEvent ? fmtDate(lastEvent.created_at) : fmtDate(match.created_at),
    progress: statusIdx < 0 ? 0 : statusIdx / (STATUS_ORDER.length - 1),
    events,
  };
}

export function toShipmentShape(live: LiveShipment): Shipment {
  return {
    number: live.trackingNumber,
    status: (live.status === 'Delivered' || live.status === 'In transit' ? live.status : 'Label created') as Shipment['status'],
    origin: live.origin,
    destination: live.destination,
    currentLocation: live.currentLocation,
    currentDetail: live.currentDetail,
    estimatedDelivery: live.estimatedDelivery,
    progress: live.progress,
    events: live.events,
  };
}
