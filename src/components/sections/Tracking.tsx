import { useState } from 'react';
import {
  Search,
  Package,
  Plane,
  Truck,
  CheckCircle2,
  Clock,
  ArrowRight,
  Calculator,
  Route,
  MapPin,
  AlertCircle,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { rateRows } from '@/data/content';
import { lookupShipment, normalizeTrackingNumber, sampleTrackingNumber, type Shipment } from '@/lib/tracking';
import { fetchLiveShipment, toShipmentShape } from '@/lib/liveTracking';
import { RouteMap } from '@/components/ui/RouteMap';
import { cn } from '@/lib/utils';

function stepIcon(index: number, shipment: Shipment) {
  const last = shipment.events.length - 1;
  if (index === last) return shipment.status === 'Delivered' ? CheckCircle2 : Package;
  if (index === 0) return Package;
  if (shipment.events[index].label.toLowerCase().includes('transit') || shipment.events[index].label.toLowerCase().includes('airside') || shipment.events[index].label.toLowerCase().includes('departed') || shipment.events[index].label.toLowerCase().includes('arrived'))
    return Plane;
  return Truck;
}

export function TrackingShowcase() {
  const [value, setValue] = useState(sampleTrackingNumber);
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'found' | 'notfound' | 'error'>('idle');
  const [searchedFor, setSearchedFor] = useState('');

  const track = async () => {
    const normalized = normalizeTrackingNumber(value);
    if (!normalized) return;
    setSearchedFor(normalized);
    setStatus('loading');
    // Check real customer shipments in the database first, then fall back to demo journeys
    const live = await fetchLiveShipment(normalized);
    if (live) {
      setShipment(toShipmentShape(live));
      setStatus('found');
      return;
    }
    const found = lookupShipment(normalized);
    if (found) {
      setShipment(found);
      setStatus('found');
    } else {
      setShipment(null);
      setStatus('notfound');
    }
  };

  return (
    <section id="tracking" className="bg-white py-20 lg:py-28">
      <Container size="wide">
        <SectionHeading
          align="center"
          eyebrow="Tracking"
          title="Follow every package, every step"
          description="Real-time status from pickup to doorstep. No guessing, no refreshing — just clarity."
        />

        <div className="mx-auto mt-10 max-w-2xl">
          <div className="flex flex-col gap-2 rounded-2xl border border-navy-100 bg-navy-50/60 p-2 sm:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-white px-4">
              <Search className="h-4.5 w-4.5 text-navy-400" />
              <input
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  if (status === 'error' || status === 'notfound') setStatus('idle');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') track();
                }}
                placeholder="Enter tracking number"
                className="h-12 flex-1 bg-transparent text-sm text-navy-900 placeholder:text-navy-400 focus:outline-none"
              />
            </div>
            <Button size="md" className="h-12 sm:px-8" onClick={track} disabled={status === 'loading' || !value.trim()}>
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Tracking…
                </>
              ) : (
                'Track package'
              )}
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-navy-500">
            <span>Try a sample:</span>
            {[
              { num: sampleTrackingNumber, label: 'In transit' },
              { num: 'MRX 1193 0045 7821', label: 'Delivered' },
              { num: 'MRX 7745 0021 3390', label: 'Label created' },
            ].map((s) => (
              <button
                key={s.num}
                onClick={() => {
                  setValue(s.num);
                  setSearchedFor(s.num);
                  setStatus('loading');
                  fetchLiveShipment(s.num).then((live) => {
                    if (live) {
                      setShipment(toShipmentShape(live));
                      setStatus('found');
                    } else {
                      const found = lookupShipment(s.num);
                      if (found) {
                        setShipment(found);
                        setStatus('found');
                      } else {
                        setShipment(null);
                        setStatus('notfound');
                      }
                    }
                  });
                }}
                className="rounded-full border border-navy-200 bg-white px-3 py-1 font-bold text-navy-700 transition-colors hover:border-accent-400 hover:text-accent-700"
              >
                {s.num} · {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        {status === 'notfound' && (
          <div className="mx-auto mt-10 max-w-3xl animate-fade-up rounded-2xl border border-red-100 bg-red-50/60 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertCircle className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-red-900">No shipment found</h3>
                <p className="mt-1 text-sm text-red-700">
                  We couldn't find a shipment for tracking number{' '}
                  <span className="font-bold">{searchedFor}</span>. Please check the number and try again.
                </p>
                <button
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-red-700 hover:text-red-900"
                  onClick={() => {
                    setValue(sampleTrackingNumber);
                    setStatus('idle');
                  }}
                >
                  <RotateCcw className="h-4 w-4" />
                  Try the sample number
                </button>
              </div>
            </div>
          </div>
        )}

        {status === 'found' && shipment && (
          <div className="mx-auto mt-10 max-w-3xl animate-fade-up rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-4 border-b border-navy-50 pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-navy-400">Tracking number</div>
                <div className="font-display text-lg font-bold text-navy-900">{shipment.number}</div>
              </div>
              <div
                className={cn(
                  'flex items-center gap-2 self-start rounded-full px-3 py-1.5 text-xs font-bold sm:self-auto',
                  shipment.status === 'Delivered'
                    ? 'bg-green-50 text-green-700'
                    : shipment.status === 'In transit'
                      ? 'bg-accent-50 text-accent-700'
                      : 'bg-navy-50 text-navy-700',
                )}
              >
                <span className="relative flex h-2 w-2">
                  {shipment.status !== 'Delivered' && shipment.status !== 'Label created' && (
                    <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent-400" />
                  )}
                  <span
                    className={cn(
                      'relative inline-flex h-2 w-2 rounded-full',
                      shipment.status === 'Delivered'
                        ? 'bg-green-500'
                        : shipment.status === 'In transit'
                          ? 'bg-accent-500'
                          : 'bg-navy-400',
                    )}
                  />
                </span>
                {shipment.status}
              </div>
            </div>

            <div className="mt-2">
              <div className="flex flex-col gap-3 rounded-xl bg-navy-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500 text-white">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-navy-900">
                      {shipment.origin} → {shipment.destination}
                    </div>
                    <div className="text-xs text-navy-500">{shipment.currentDetail}</div>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-sm font-bold text-navy-900">{shipment.estimatedDelivery}</div>
                  <div className="text-xs text-navy-500">
                    {shipment.status === 'Delivered' ? 'Delivered' : 'Estimated delivery'}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 rounded-xl bg-navy-50/50 px-4 py-2.5 text-xs text-navy-600">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-500" />
              Current location: {shipment.currentLocation}
            </div>

            <div className="mt-5">
              <RouteMap
                origin={shipment.origin}
                destination={shipment.destination}
                progress={shipment.progress}
                currentDetail={shipment.currentDetail}
              />
            </div>

            <ol className="mt-6 space-y-0">
              {shipment.events.map((step, i) => {
                const Icon = stepIcon(i, shipment);
                const last = i === shipment.events.length - 1;
                return (
                  <li key={step.label + i} className="relative flex gap-4 pb-6 last:pb-0">
                    {!last && (
                      <span
                        className={cn(
                          'absolute left-4 top-9 h-full w-0.5',
                          step.done ? 'bg-accent-300' : 'bg-navy-100',
                        )}
                      />
                    )}
                    <div
                      className={cn(
                        'relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-white',
                        step.done
                          ? 'bg-accent-500 text-white'
                          : step.active
                            ? 'bg-navy-900 text-white'
                            : 'bg-navy-100 text-navy-400',
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="pt-1">
                      <div
                        className={cn(
                          'text-sm font-bold',
                          step.done || step.active ? 'text-navy-900' : 'text-navy-400',
                        )}
                      >
                        {step.label}
                      </div>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-navy-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {step.location}
                        </span>
                        <span>·</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {step.time}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </Container>
    </section>
  );
}

export function RatesAndTransit() {
  return (
    <section id="rates" className="bg-navy-50 py-20 lg:py-28">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Rates table */}
          <div id="rates-card">
            <SectionHeading
              eyebrow="Shipping Rates"
              title="Transparent pricing, instantly"
              description="Sample rates for popular lanes. Get a custom quote in seconds with no account required."
            />
            <div className="mt-8 overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm">
              <div className="grid grid-cols-12 gap-2 border-b border-navy-100 bg-navy-50/60 px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-navy-500">
                <div className="col-span-4">Route</div>
                <div className="col-span-3">Service</div>
                <div className="col-span-2 text-center">Delivery</div>
                <div className="col-span-3 text-right">From</div>
              </div>
              {rateRows.map((row, i) => (
                <div
                  key={i}
                  className="grid grid-cols-12 items-center gap-2 border-b border-navy-50 px-5 py-3.5 text-sm last:border-0 transition-colors hover:bg-navy-50/40"
                >
                  <div className="col-span-4">
                    <div className="font-semibold text-navy-900">{row.origin}</div>
                    <div className="flex items-center gap-1 text-xs text-navy-500">
                      <ArrowRight className="h-3 w-3" />
                      {row.destination}
                    </div>
                  </div>
                  <div className="col-span-3">
                    <span className="inline-flex rounded-full bg-navy-50 px-2 py-0.5 text-xs font-semibold text-navy-700">
                      {row.service}
                    </span>
                  </div>
                  <div className="col-span-2 text-center text-sm font-medium text-navy-700">{row.delivery}</div>
                  <div className="col-span-3 text-right font-display text-base font-bold text-navy-900">{row.price}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-navy-500">
              <Calculator className="h-4 w-4" />
              Rates shown for a 2 kg package, indicative only.
            </div>
            <Button href="#shipping" variant="secondary" className="mt-6">
              Get an exact quote
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Transit calculator */}
          <div id="transit">
            <SectionHeading
              eyebrow="Transit Times"
              title="Plan around your deadline"
              description="Estimate delivery windows for any lane before you book. Time-definite options clearly marked."
            />
            <div className="mt-8 rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-navy-500">From</label>
                  <input
                    defaultValue="New York, US"
                    className="mt-2 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-navy-500">To</label>
                  <input
                    defaultValue="Tokyo, JP"
                    className="mt-2 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
                  />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-navy-500">Weight</label>
                  <input
                    defaultValue="2.5 kg"
                    className="mt-2 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-navy-500">Ship date</label>
                  <input
                    defaultValue="Nov 29, 2026"
                    className="mt-2 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  { name: 'Meridian Express', days: '1–2 days', arrival: 'Dec 1, by 18:00', tag: 'Guaranteed', price: '$78.40' },
                  { name: 'Meridian Priority', days: '2–3 days', arrival: 'Dec 2, by 18:00', tag: 'Day-definite', price: '$61.20' },
                  { name: 'Meridian Economy', days: '4–5 days', arrival: 'Dec 4–5', tag: 'Deferred', price: '$42.90' },
                ].map((opt) => (
                  <div
                    key={opt.name}
                    className="flex items-center justify-between rounded-xl border border-navy-100 p-4 transition-colors hover:border-accent-300 hover:bg-accent-50/30"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-700">
                        <Route className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-navy-900">{opt.name}</span>
                          <span className="rounded-full bg-navy-100 px-2 py-0.5 text-[10px] font-bold text-navy-600">
                            {opt.tag}
                          </span>
                        </div>
                        <div className="text-xs text-navy-500">
                          {opt.days} · Arrives {opt.arrival}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-base font-bold text-navy-900">{opt.price}</div>
                      <a href="#shipping" className="text-xs font-bold text-accent-600 hover:text-accent-700">
                        Select →
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
