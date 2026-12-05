import { useState } from 'react';
import { ArrowRight, CheckCircle2, Linkedin, Twitter, Facebook, Instagram, Youtube, Mail, Phone } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { LegalViewer } from '@/components/LegalViewer';

const columns = [
  {
    title: 'Shipping',
    links: [
      { label: 'Create a Shipment', href: '#ship' },
      { label: 'Shipping Rates', href: '#rates' },
      { label: 'Transit Times', href: '#transit' },
      { label: 'Schedule a Pickup', href: '#ship' },
      { label: 'International Shipping', href: '#international' },
      { label: 'Freight Shipping', href: '#international' },
    ],
  },
  {
    title: 'Tracking',
    links: [
      { label: 'Track a Package', href: '#tracking' },
      { label: 'Track by Reference', href: '#tracking' },
      { label: 'Advanced Tracking', href: '#tracking' },
      { label: 'Proof of Delivery', href: '#tracking' },
      { label: 'Notifications', href: '#tracking' },
    ],
  },
  {
    title: 'Business',
    links: [
      { label: 'Enterprise Accounts', href: '#business' },
      { label: 'Integration & API', href: '#business' },
      { label: 'Warehouse & Fulfilment', href: '#business' },
      { label: 'Returns Management', href: '#business' },
      { label: 'Customs Brokerage', href: '#business' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Company', href: '#about' },
      { label: 'Sustainability', href: '#about' },
      { label: 'Careers', href: '#about' },
      { label: 'Newsroom', href: '#news' },
      { label: 'Investor Relations', href: '#about' },
    ],
  },
];

const socials = [
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <footer className="bg-navy-950 text-navy-300">
      <LegalViewer />
      {/* Newsletter */}
      <div className="border-b border-navy-800">
        <Container size="wide" className="py-12">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Stay ahead of your shipments
              </h3>
              <p className="mt-2 text-sm text-navy-400">
                Service updates, product launches and logistics insights — monthly, no noise.
              </p>
            </div>
            <form
              className="flex w-full max-w-lg gap-2 lg:justify-self-end"
              onSubmit={(e) => {
                e.preventDefault();
                if (email) setSubmitted(true);
              }}
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                className="h-12 flex-1 rounded-xl border border-navy-700 bg-navy-900 px-4 text-sm text-white placeholder:text-navy-500 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/40"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center gap-1.5 rounded-xl bg-accent-500 px-5 text-sm font-semibold text-white transition-colors hover:bg-accent-600"
              >
                {submitted ? <CheckCircle2 className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                {submitted ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
          </div>
        </Container>
      </div>

      {/* Link columns */}
      <Container size="wide" className="py-14">
        <div className="grid gap-10 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy-400">
              Premium international courier and logistics. Moving what matters across 220+ countries
              with reliability, speed and care.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a
                href="mailto:meridianexpressglobals@gmail.com"
                className="flex items-center gap-2 text-navy-300 transition-colors hover:text-accent-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-accent-400" />
                meridianexpressglobals@gmail.com
              </a>
              <a
                href="tel:+12623745619"
                className="flex items-center gap-2 text-navy-300 transition-colors hover:text-accent-400"
              >
                <Phone className="h-4 w-4 shrink-0 text-accent-400" />
                +1 (262) 374-5619
              </a>
            </div>
            <div className="mt-6 flex gap-2">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-navy-300 transition-colors hover:bg-accent-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-navy-400 transition-colors hover:text-accent-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-navy-800">
        <Container size="wide" className="flex flex-col items-center justify-between gap-4 py-6 text-xs text-navy-500 sm:flex-row">
          <p>© 2026 Meridian Express Corporation. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="#terms" className="hover:text-navy-200">Terms of Use</a>
            <a href="#privacy" className="hover:text-navy-200">Privacy</a>
            <a href="#cookies" className="hover:text-navy-200">Cookies</a>
            <a href="#accessibility" className="hover:text-navy-200">Accessibility</a>
            <a href="#sitemap" className="hover:text-navy-200">Site Map</a>
          </div>
        </Container>
      </div>
    </footer>
  );
}
