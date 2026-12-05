import { useState } from 'react';
import {
  ArrowRight,
  Package,
  Search,
  Calculator,
  Plane,
  Truck,
  ShieldCheck,
  MapPin,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { stats } from '@/data/content';
import { lookupShipment, normalizeTrackingNumber, sampleTrackingNumber, type Shipment } from '@/lib/tracking';
import { cn } from '@/lib/utils';

const tabs = [
  { id: 'track', label: 'Track', icon: Search },
  { id: 'ship', label: 'Ship', icon: Package },
  { id: 'quote', label: 'Get a Quote', icon: Calculator },
] as const;

type TabId = (typeof tabs)[number]['id'];

export function Hero() {
  const [tab, setTab] = useState<TabId>('track');
  const [tracking, setTracking] = useState('');
  const [heroStatus, setHeroStatus] = useState<'idle' | 'loading' | 'found' | 'notfound'>('idle');
  const [heroShipment, setHeroShipment] = useState<Shipment | null>(null);

  const heroTrack = () => {
    const normalized = normalizeTrackingNumber(tracking);
    if (!normalized) return;
    setHeroStatus('loading');
    window.setTimeout(() => {
      const found = lookupShipment(normalized);
      setHeroShipment(found);
      setHeroStatus(found ? 'found' : 'notfound');
    }, 700);
  };

  return (
    <section id="top" className="relative overflow-hidden bg-navy-950 pt-28 text-white lg:pt-36">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900" />
      <div className="hero-grid absolute inset-0 opacity-60" />
      <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-accent-500/15 blur-3xl" />
      <div className="absolute -right-32 top-20 h-[30rem] w-[30rem] rounded-full bg-navy-500/20 blur-3xl" />
      <div className="noise absolute inset-0 opacity-[0.04]" />

      <Container size="wide" className="relative pb-20 lg:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left copy */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-navy-100 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-500" />
              </span>
              Global network operating normally
            </div>

            <h1 className="font-display mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Move what matters,
              <br />
              <span className="gradient-text">across the world.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-200">
              Premium international courier and logistics trusted by 90,000 businesses.
              Ship to 220+ countries, track in real time, and deliver on your promises.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#shipping" size="lg" variant="primary">
                Ship Now
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="#tracking" size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40">
                Track a Package
              </Button>
            </div>

            {/* Trust row */}
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-navy-300">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right tool card */}
          <div className="animate-scale-in lg:justify-self-end">
            <div className="relative w-full max-w-md">
              {/* Floating badges */}
              <div className="absolute -left-6 -top-6 z-10 hidden animate-float rounded-2xl bg-white p-3 shadow-2xl sm:block">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-50 text-accent-600">
                    <Plane className="h-4.5 w-4.5" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-xs font-bold text-navy-900">Express Air</div>
                    <div className="text-[10px] text-navy-500">1–2 days · 220 countries</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-4 z-10 hidden animate-float rounded-2xl bg-white p-3 shadow-2xl sm:block" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-green-600">
                    <ShieldCheck className="h-4.5 w-4.5" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-xs font-bold text-navy-900">Insured & Tracked</div>
                    <div className="text-[10px] text-navy-500">Up to $1,000 coverage</div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white p-2 shadow-2xl shadow-navy-950/40">
                <div className="rounded-[1.25rem] bg-navy-50 p-5">
                  {/* Tabs */}
                  <div className="grid grid-cols-3 gap-1 rounded-xl bg-navy-100 p-1">
                    {tabs.map((t) => {
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.id}
                          onClick={() => {
                            setTab(t.id);
                            setHeroStatus('idle');
                          }}
                          className={cn(
                            'flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all',
                            tab === t.id
                              ? 'bg-white text-navy-900 shadow-sm'
                              : 'text-navy-500 hover:text-navy-800',
                          )}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {t.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5">
                    {tab === 'track' && (
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-navy-500">
                          Tracking Number
                        </label>
                        <div className="mt-2 flex gap-2">
                          <input
                            value={tracking}
                            onChange={(e) => {
                              setTracking(e.target.value);
                              if (heroStatus === 'notfound') setHeroStatus('idle');
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') heroTrack();
                            }}
                            placeholder={`e.g. ${sampleTrackingNumber}`}
                            className="h-11 flex-1 rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
                          />
                          <Button
                            size="md"
                            onClick={heroTrack}
                            disabled={heroStatus === 'loading' || !tracking.trim()}
                            className="shrink-0"
                          >
                            {heroStatus === 'loading' ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              'Track'
                            )}
                          </Button>
                        </div>
                        {heroStatus === 'found' && heroShipment ? (
                          <div className="mt-4 animate-fade-up rounded-xl border border-navy-100 bg-white p-4">
                            <div className="flex items-center justify-between">
                              <div className="text-xs font-bold text-navy-500">{heroShipment.number}</div>
                              <div
                                className={cn(
                                  'flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold',
                                  heroShipment.status === 'Delivered'
                                    ? 'bg-green-50 text-green-700'
                                    : heroShipment.status === 'In transit'
                                      ? 'bg-accent-50 text-accent-700'
                                      : 'bg-navy-50 text-navy-700',
                                )}
                              >
                                <span
                                  className={cn(
                                    'h-1.5 w-1.5 rounded-full',
                                    heroShipment.status === 'Delivered'
                                      ? 'bg-green-500'
                                      : heroShipment.status === 'In transit'
                                        ? 'bg-accent-500'
                                        : 'bg-navy-400',
                                  )}
                                />
                                {heroShipment.status}
                              </div>
                            </div>
                            <div className="mt-3 flex items-center gap-2">
                              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-50 text-accent-600">
                                <Plane className="h-4 w-4" />
                              </div>
                              <div className="flex-1">
                                <div className="text-sm font-bold text-navy-900">
                                  {heroShipment.origin} → {heroShipment.destination}
                                </div>
                                <div className="text-[11px] text-navy-500">
                                  {heroShipment.status === 'Delivered'
                                    ? heroShipment.estimatedDelivery
                                    : `Arriving ${heroShipment.estimatedDelivery}`}
                                </div>
                              </div>
                            </div>
                            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-navy-500">
                              <MapPin className="h-3 w-3 text-accent-500" />
                              {heroShipment.currentDetail}
                            </div>
                            <a
                              href="#tracking"
                              onClick={() => setTab('track')}
                              className="mt-3 flex items-center gap-1 text-[11px] font-bold text-accent-600 hover:text-accent-700"
                            >
                              View full timeline
                              <ArrowRight className="h-3 w-3" />
                            </a>
                          </div>
                        ) : heroStatus === 'notfound' ? (
                          <div className="mt-4 animate-fade-up flex items-start gap-2 rounded-xl border border-red-100 bg-red-50/60 p-3.5">
                            <AlertCircle className="h-4 w-4 shrink-0 text-red-500" />
                            <p className="text-[11px] leading-relaxed text-red-700">
                              No shipment found for that number. Double-check it and try again — or use the
                              sample number {sampleTrackingNumber}.
                            </p>
                          </div>
                        ) : (
                          <p className="mt-3 text-xs text-navy-500">
                            Enter a tracking number, or try the sample above.
                          </p>
                        )}
                      </div>
                    )}

                    {tab === 'ship' && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          <Field label="From" placeholder="Origin ZIP / city" />
                          <Field label="To" placeholder="Destination" />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <Field label="Weight" placeholder="kg" />
                          <Field label="Length" placeholder="cm" />
                        </div>
                        <Button href="#shipping" className="mt-1 w-full">
                          Create Shipment
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    )}

                    {tab === 'quote' && (
                      <div className="space-y-3">
                        <Field label="Origin" placeholder="City or postal code" />
                        <Field label="Destination" placeholder="City or postal code" />
                        <div className="grid grid-cols-2 gap-3">
                          <Field label="Weight" placeholder="kg" />
                          <Field label="Service" placeholder="Express" />
                        </div>
                        <Button href="#rates" className="mt-1 w-full">
                          Get Quote
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Trust marquee */}
      <TrustMarquee />
    </section>
  );
}

function Field({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-navy-500">{label}</label>
      <input
        placeholder={placeholder}
        className="mt-2 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
      />
    </div>
  );
}

const partners = [
  'Northwind',
  'Atlas Hardware',
  'Lumen Retail',
  'Cobalt Systems',
  'Veridian Pharma',
  'Helix Apparel',
  'Orbital Tech',
  'Sterling Goods',
];

function TrustMarquee() {
  return (
    <div className="relative border-t border-white/10 bg-navy-950/80 py-6 backdrop-blur-sm">
      <Container size="wide">
        <div className="flex flex-col items-center gap-4 lg:flex-row lg:justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-navy-400">
            Trusted by 90,000+ businesses
          </span>
          <div className="relative w-full max-w-3xl overflow-hidden lg:max-w-2xl">
            <div className="flex animate-marquee gap-10 whitespace-nowrap">
              {[...partners, ...partners].map((p, i) => (
                <span
                  key={i}
                  className="font-display text-sm font-bold uppercase tracking-wider text-navy-400/70"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
