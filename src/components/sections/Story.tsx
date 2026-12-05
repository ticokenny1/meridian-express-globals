import { useState } from 'react';
import {
  Quote,
  Star,
  ArrowRight,
  MapPin,
  Clock,
  Building2,
  Store,
  Box,
  Phone,
  Mail,
  MessageSquare,
  ChevronDown,
  Newspaper,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { testimonials, newsItems, locationPoints, faqs } from '@/data/content';
import { cn } from '@/lib/utils';

export function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container size="wide">
        <SectionHeading
          align="center"
          eyebrow="Customer Stories"
          title="Businesses ship smarter with Meridian"
          description="90,000+ companies across retail, manufacturing and healthcare trust us with their most important deliveries."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-navy-100 bg-navy-50/40 p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <Quote className="h-8 w-8 text-accent-300" />
              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-700">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-navy-100 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-white">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-bold text-navy-900">{t.name}</div>
                  <div className="text-xs text-navy-500">
                    {t.role} · {t.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Locations() {
  const typeIcon = {
    Hub: Building2,
    'Service Point': Store,
    Locker: Box,
  };
  return (
    <section id="locations" className="bg-navy-50 py-20 lg:py-28">
      <Container size="wide">
        <SectionHeading
          eyebrow="Locations"
          title="2,400+ service points, always nearby"
          description="Drop off, pick up or get packing help at hubs, service points and 24/7 self-service lockers worldwide."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locationPoints.map((p) => {
            const Icon = typeIcon[p.type];
            return (
              <div
                key={p.city}
                className="group rounded-2xl border border-navy-100 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white transition-colors group-hover:bg-accent-500">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-600">
                    {p.type}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-navy-900">{p.city}</h3>
                <div className="text-xs font-semibold text-navy-500">{p.country}</div>
                <div className="mt-3 space-y-1.5 text-sm text-navy-600">
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" />
                    {p.address}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-navy-400" />
                    {p.hours}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Button href="#contact" variant="outline">
            View all locations on the map
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}

export function News() {
  return (
    <section id="news" className="bg-white py-20 lg:py-28">
      <Container size="wide">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Newsroom"
            title="What's happening at Meridian"
            description="Network expansions, sustainability milestones and product launches from across the company."
          />
          <Button href="#news" variant="ghost" className="shrink-0">
            All updates
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {newsItems.map((n) => (
            <article
              key={n.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden bg-gradient-to-br from-navy-800 to-navy-950 p-5">
                <div className="hero-grid absolute inset-0 opacity-30" />
                <Newspaper className="absolute right-4 top-4 h-6 w-6 text-white/20" />
                <div className="relative flex h-full flex-col justify-between">
                  <span className="w-fit rounded-full bg-accent-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    {n.category}
                  </span>
                  <span className="text-xs font-medium text-navy-300">{n.date}</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-bold leading-snug text-navy-900 group-hover:text-accent-600">
                  {n.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">{n.excerpt}</p>
                <a
                  href="#news"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-navy-900 transition-colors group-hover:text-accent-600"
                >
                  Read more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-navy-50 py-20 lg:py-28">
      <Container size="narrow">
        <SectionHeading
          align="center"
          eyebrow="Support"
          title="Frequently asked questions"
          description="Everything you need to know about shipping, tracking and accounts. Can't find an answer? Our team is one click away."
        />
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className="overflow-hidden rounded-2xl border border-navy-100 bg-white"
              >
                <button
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="text-sm font-bold text-navy-900 sm:text-base">{f.q}</span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-navy-400 transition-transform',
                      isOpen && 'rotate-180 text-accent-500',
                    )}
                  />
                </button>
                <div
                  className={cn(
                    'grid transition-all duration-300',
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-navy-600">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export function BusinessCTA() {
  return (
    <section id="business" className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-950 to-navy-900" />
      <div className="hero-grid absolute inset-0 opacity-30" />
      <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-accent-500/15 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-navy-500/20 blur-3xl" />

      <Container size="wide" className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Business Solutions"
              title="Ship at scale with a carrier that grows with you"
              description="Volume pricing, dedicated coordinators, API access and SLAs built for enterprise operations. Get set up in one business day."
              light
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#contact" size="lg" variant="primary">
                Open a business account
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href="#business"
                size="lg"
                variant="outline"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/40"
              >
                Talk to sales
              </Button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { value: '28%', label: 'Avg. transit time reduction' },
              { value: '1 day', label: 'To activate an account' },
              { value: '99.2%', label: 'On-time delivery rate' },
              { value: '<90s', label: 'Support response time' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className="font-display text-3xl font-extrabold text-accent-400">{s.value}</div>
                <div className="mt-1 text-sm text-navy-300">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mkjrdpgg';

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Contact Us"
              title="We're here to help, any hour"
              description="Sales, support or general questions — reach the right team fast. We respond within one business hour."
            />
            <div className="mt-8 space-y-4">
              {[
                { icon: Phone, title: 'Call us', value: '+1 (262) 374-5619', sub: 'Mon–Sat · 07:00–22:00', href: 'tel:+12623745619' },
                { icon: Mail, title: 'Email', value: 'meridianexpressglobals@gmail.com', sub: 'We respond within one business hour', href: 'mailto:meridianexpressglobals@gmail.com' },
                { icon: MessageSquare, title: 'Live chat', value: 'Start a chat', sub: 'In-app and on the website' },
              ].map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.title}
                    href={c.href}
                    className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-navy-50/40 p-5 transition-colors hover:border-accent-300"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-navy-500">
                        {c.title}
                      </div>
                      <div className="font-display text-base font-bold text-navy-900">{c.value}</div>
                      <div className="text-xs text-navy-500">{c.sub}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-navy-100 bg-navy-50/40 p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-navy-900">Send us a message</h3>
            <p className="mt-1 text-sm text-navy-500">
              Fill in the form and a specialist will get back to you.
            </p>
            <form
              className="mt-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                const form = e.currentTarget;
                setStatus('sending');
                try {
                  const res = await fetch(FORMSPREE_ENDPOINT, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { Accept: 'application/json' },
                  });
                  if (res.ok) {
                    setStatus('sent');
                    form.reset();
                  } else {
                    setStatus('error');
                  }
                } catch {
                  setStatus('error');
                }
              }}
            >
              {status === 'sent' && (
                <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700 animate-fade-up">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Message sent — we'll get back to you within one business hour.
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 animate-fade-up">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  Something went wrong. Please try again or email us directly at{' '}
                  <a href="mailto:meridianexpressglobals@gmail.com" className="underline">
                    meridianexpressglobals@gmail.com
                  </a>
                  .
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="First name" placeholder="Jane" name="firstName" required />
                <Input label="Last name" placeholder="Cooper" name="lastName" required />
              </div>
              <Input label="Work email" placeholder="jane@company.com" type="email" name="email" required />
              <Input label="Company" placeholder="Company name" name="company" />
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-navy-500">
                  How can we help?
                </label>
                <textarea
                  rows={4}
                  name="message"
                  placeholder="Tell us about your shipping needs…"
                  className="mt-2 w-full rounded-xl border border-navy-200 bg-white px-3.5 py-3 text-sm text-navy-900 placeholder:text-navy-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
                />
              </div>
              <Button type="submit" className="w-full" size="lg" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Message sent' : 'Send message'}
                {status !== 'sending' && status !== 'sent' && <ArrowRight className="h-4 w-4" />}
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Input({
  label,
  placeholder,
  type = 'text',
  name,
  required = false,
}: {
  label: string;
  placeholder: string;
  type?: string;
  name?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-navy-500">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="mt-2 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
      />
    </div>
  );
}
