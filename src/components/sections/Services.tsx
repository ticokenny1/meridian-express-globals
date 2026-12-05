import {
  Plane,
  Truck,
  Ship,
  PackageCheck,
  RotateCcw,
  Zap,
  Clock,
  Globe2,
  ShieldCheck,
  Headset,
  BarChart3,
  Leaf,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { services, regions, stats } from '@/data/content';
import { cn } from '@/lib/utils';

const iconMap: Record<string, typeof Plane> = {
  'same-day': Zap,
  express: Plane,
  priority: Plane,
  economy: Truck,
  freight: Ship,
  returns: RotateCcw,
};

export function Services() {
  return (
    <section id="shipping" className="relative bg-white py-20 lg:py-28">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Our Services"
            title="Shipping built for every urgency and scale"
            description="From same-day metro courier to ocean freight containers — choose the service that fits your timeline and budget."
          />
          <Button href="#rates" variant="outline" size="md" className="shrink-0">
            Compare all services
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = iconMap[s.id] ?? PackageCheck;
            return (
              <article
                key={s.id}
                className={cn(
                  'group relative flex flex-col rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
                  s.popular
                    ? 'border-accent-200 shadow-lg ring-1 ring-accent-100'
                    : 'border-navy-100 hover:border-navy-200',
                )}
              >
                {s.popular && (
                  <span className="absolute -top-3 right-5 rounded-full bg-accent-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                    Most popular
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'flex h-11 w-11 items-center justify-center rounded-xl transition-colors',
                      s.popular ? 'bg-accent-50 text-accent-600' : 'bg-navy-50 text-navy-700 group-hover:bg-navy-900 group-hover:text-white',
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy-900">{s.name}</h3>
                    <p className="text-xs font-semibold text-navy-500">{s.tagline}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-navy-600">{s.description}</p>

                <dl className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-navy-50/70 p-4">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-navy-400">Delivery</dt>
                    <dd className="mt-0.5 text-sm font-bold text-navy-900">{s.deliveryWindow}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-navy-400">Max weight</dt>
                    <dd className="mt-0.5 text-sm font-bold text-navy-900">{s.maxWeight}</dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-navy-600">
                      <Check className="h-4 w-4 shrink-0 text-accent-500" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#shipping"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-bold text-navy-900 transition-colors group-hover:text-accent-600"
                >
                  Get started
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function GlobalReach() {
  return (
    <section id="international" className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 to-navy-950" />
      <div className="hero-grid absolute inset-0 opacity-30" />
      <div className="absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-accent-500/10 blur-3xl" />

      <Container size="wide" className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Global Network"
              title="One network. 220+ countries. Zero friction."
              description="Six continent-spanning hubs, 2,400+ service points and a fleet of 1,800+ vehicles keep your shipments moving every hour of every day."
              light
            />
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="font-display text-2xl font-extrabold text-white">{s.value}</div>
                  <div className="mt-0.5 text-xs text-navy-300">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex gap-3">
              <Button href="#locations" variant="primary">Find a location</Button>
              <Button href="#business" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40">
                Business solutions
              </Button>
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="border-b border-white/10 px-6 py-4">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                  Regional performance
                </h3>
              </div>
              <div className="divide-y divide-white/10">
                {regions.map((r) => (
                  <div key={r.name} className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-white/5">
                    <div className="flex items-center gap-3">
                      <Globe2 className="h-5 w-5 text-accent-400" />
                      <div>
                        <div className="text-sm font-bold text-white">{r.name}</div>
                        <div className="text-xs text-navy-400">
                          {r.countries} countries · {r.hubs} hubs
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-accent-400">{r.avgDelivery}</div>
                      <div className="text-[10px] text-navy-400">avg. delivery</div>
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

const reasons = [
  {
    icon: Clock,
    title: 'Time-definite delivery',
    description: 'Commit to your customers with confidence. Money-back guarantee on Express services.',
  },
  {
    icon: ShieldCheck,
    title: 'Insured & secure',
    description: 'Coverage up to $1,000 per shipment, with signature and proof-of-delivery on every package.',
  },
  {
    icon: BarChart3,
    title: 'Real-time visibility',
    description: 'Track from origin to doorstep with scans at every milestone, email and SMS alerts included.',
  },
  {
    icon: Headset,
    title: '24/7 human support',
    description: 'Talk to a real coordinator any hour. Average response time under 90 seconds.',
  },
  {
    icon: Leaf,
    title: 'Carbon-neutral options',
    description: 'Offset emissions on every shipment at checkout, with audited sustainability reports.',
  },
  {
    icon: Globe2,
    title: 'Customs expertise',
    description: 'In-house brokerage in 60+ markets keeps cross-border shipments moving without delays.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="bg-navy-50 py-20 lg:py-28">
      <Container size="wide">
        <SectionHeading
          align="center"
          eyebrow="Why Meridian"
          title="The carrier that enterprises outgrow their old provider for"
          description="Reliability, visibility and support that scale with you — from your first package to your millionth."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                className="group rounded-2xl border border-navy-100 bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white transition-colors group-hover:bg-accent-500">
                  <Icon className="h-5.5 w-5.5" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold text-navy-900">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{r.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
