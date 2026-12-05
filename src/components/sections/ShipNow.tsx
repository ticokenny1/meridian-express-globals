import { useState } from 'react';
import {
  Package,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Copy,
  ArrowRight,
  User,
  Printer,
  BadgeDollarSign,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { supabase, useAuth } from '@/lib/supabase';
import { AuthModal } from '@/components/AuthModal';
import { ShippingLabelModal } from '@/components/ui/ShippingLabel';
import { quotePrice, formatPrice } from '@/lib/pricing';
import { services } from '@/data/content';

type ShipState = { trackingNumber: string; destination: string } | null;

function generateTrackingNumber() {
  const block = () => Math.floor(1000 + Math.random() * 9000);
  return `MRX ${block()} ${block()} ${block()}`;
}

export function ShipNow() {
  const { session } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [created, setCreated] = useState<ShipState>(null);
  const [copied, setCopied] = useState(false);
  const [labelOpen, setLabelOpen] = useState(false);
  const [quote, setQuote] = useState<number | null>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session) {
      setAuthOpen(true);
      return;
    }
    const fd = new FormData(e.currentTarget);
    const num = (k: string) => {
      const v = fd.get(k);
      return typeof v === 'string' && v.trim() ? v.trim() : null;
    };
    const weight = num('weightKg');
    if (!weight || Number(weight) <= 0) {
      setErrorMsg('Please enter a valid package weight.');
      setStatus('error');
      return;
    }
    const payload = {
      service: String(fd.get('service') || 'Meridian Express'),
      sender_name: String(fd.get('senderName') || ''),
      sender_email: String(fd.get('senderEmail') || ''),
      origin_name: String(fd.get('originName') || ''),
      origin_address: String(fd.get('originAddress') || ''),
      origin_city: String(fd.get('originCity') || ''),
      origin_country: String(fd.get('originCountry') || ''),
      recipient_name: String(fd.get('recipientName') || ''),
      recipient_email: String(fd.get('recipientEmail') || ''),
      dest_address: String(fd.get('destAddress') || ''),
      dest_city: String(fd.get('destCity') || ''),
      dest_country: String(fd.get('destCountry') || ''),
      weight_kg: Number(weight),
      length_cm: num('lengthCm') ? Number(num('lengthCm')) : null,
      width_cm: num('widthCm') ? Number(num('widthCm')) : null,
      height_cm: num('heightCm') ? Number(num('heightCm')) : null,
      contents: String(fd.get('contents') || ''),
    };
    const price = quotePrice(payload.service, payload.weight_kg, payload.origin_country, payload.dest_country);
    setQuote(price);
    setStatus('sending');
    setErrorMsg('');
    const { data, error } = await supabase
      .from('shipments')
      .insert({ ...payload, price_total: price, tracking_number: generateTrackingNumber() })
      .select('tracking_number, dest_city, dest_country')
      .single();
    if (error || !data) {
      setErrorMsg(error?.message ?? 'Could not create the shipment. Please try again.');
      setStatus('error');
      return;
    }
    setCreated({ trackingNumber: data.tracking_number, destination: `${data.dest_city}, ${data.dest_country}` });
    setQuote(null);
    setStatus('idle');
  };

  const liveQuote = (form: React.FormEvent<HTMLFormElement> | null) => {
    if (!form) return;
    const fd = new FormData(form.currentTarget as HTMLFormElement);
    const g = (k: string) => String(fd.get(k) ?? '').trim();
    const w = Number(g('weightKg'));
    if (g('service') && w > 0 && g('originCountry') && g('destCountry')) {
      setQuote(quotePrice(g('service'), w, g('originCountry'), g('destCountry')));
    } else {
      setQuote(null);
    }
  };

  return (
    <section id="ship" className="bg-white py-20 lg:py-28">
      <Container size="wide">
        <SectionHeading
          align="center"
          eyebrow="Ship Now"
          title="Create a shipment in minutes"
          description="Tell us what you're sending and where it's going. We'll generate a tracking number instantly."
        />

        {created ? (
          <div className="mx-auto mt-10 max-w-2xl animate-fade-up rounded-3xl border border-green-200 bg-green-50/60 p-8 text-center sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="font-display mt-4 text-2xl font-bold text-navy-900">Shipment created</h3>
            <p className="mt-1 text-sm text-navy-600">
              Your package is booked to <span className="font-semibold">{created.destination}</span>. Keep this
              tracking number safe.
            </p>
            <div className="mx-auto mt-6 flex max-w-sm items-center justify-between gap-3 rounded-xl border border-navy-200 bg-white px-4 py-3">
              <span className="font-display text-base font-bold text-navy-900">{created.trackingNumber}</span>
              <button
                className="flex items-center gap-1 text-xs font-bold text-accent-600 hover:text-accent-700"
                onClick={() => {
                  navigator.clipboard?.writeText(created.trackingNumber);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2000);
                }}
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button variant="secondary" onClick={() => setCreated(null)}>
                Create another shipment
              </Button>
              <Button variant="secondary" onClick={() => setLabelOpen(true)}>
                <Printer className="h-4 w-4" />
                Print label
              </Button>
              <Button href="#tracking" variant="outline">
                Track this package
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <form className="mx-auto mt-10 max-w-3xl rounded-3xl border border-navy-100 bg-navy-50/40 p-6 sm:p-8" onSubmit={submit} onChange={liveQuote}>
            {!session && (
              <div className="mb-6 flex flex-col items-start gap-3 rounded-xl border border-accent-200 bg-accent-50/70 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-sm font-semibold text-navy-800">
                  <User className="h-4 w-4 text-accent-600" />
                  Sign in to create a shipment — your tracking number is saved to your account.
                </p>
                <Button size="sm" onClick={() => setAuthOpen(true)}>
                  Sign in
                </Button>
              </div>
            )}
            {status === 'error' && (
              <div className="mb-6 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 animate-fade-up">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                {errorMsg || 'Something went wrong. Please try again.'}
              </div>
            )}

            <fieldset disabled={status === 'sending'}>
              <FormSectionTitle step={1} title="Service" icon={Package} />
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Select label="Service level" name="service" defaultValue="Meridian Express">
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} — {s.deliveryWindow}
                    </option>
                  ))}
                </Select>
              </div>

              <FormSectionTitle step={2} title="Pickup details" icon={Package} />
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Input label="Sender name" name="senderName" placeholder="Jane Cooper" required />
                <Input label="Sender email" name="senderEmail" type="email" placeholder="jane@company.com" required />
                <Input label="Pickup contact / company" name="originName" placeholder="Acme HQ" required />
                <Input label="Pickup address" name="originAddress" placeholder="520 W 34th St" required />
                <Input label="City" name="originCity" placeholder="New York" required />
                <Input label="Country" name="originCountry" placeholder="United States" required />
              </div>

              <FormSectionTitle step={3} title="Delivery details" icon={Package} />
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Input label="Recipient name" name="recipientName" placeholder="John Smith" required />
                <Input label="Recipient email" name="recipientEmail" type="email" placeholder="john@example.com" required />
                <Input label="Delivery address" name="destAddress" placeholder="1 King Street" required />
                <Input label="City" name="destCity" placeholder="London" required />
                <Input label="Country" name="destCountry" placeholder="United Kingdom" required />
              </div>

              <FormSectionTitle step={4} title="Package" icon={Package} />
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <Input label="Weight (kg)" name="weightKg" type="number" step="0.1" min="0.1" placeholder="2.5" required />
                <Input label="Contents" name="contents" placeholder="Documents, electronics…" required />
                <Input label="Length (cm)" name="lengthCm" type="number" step="0.1" min="0" placeholder="30" />
                <Input label="Width (cm)" name="widthCm" type="number" step="0.1" min="0" placeholder="20" />
                <Input label="Height (cm)" name="heightCm" type="number" step="0.1" min="0" placeholder="10" />
              </div>

              {quote !== null && (
                <div className="mt-8 flex items-center justify-between rounded-2xl border border-accent-200 bg-accent-50/70 px-5 py-4 animate-fade-up">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500 text-white">
                      <BadgeDollarSign className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-navy-500">Your quote</div>
                      <div className="text-xs text-navy-500">Based on service, weight and route. Finalized at pickup.</div>
                    </div>
                  </div>
                  <div className="font-display text-2xl font-extrabold text-navy-900">{formatPrice(quote)}</div>
                </div>
              )}

              <Button type="submit" size="lg" className="mt-6 w-full" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating shipment…
                  </>
                ) : (
                  <>
                    Create shipment
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </fieldset>
          </form>
        )}
      </Container>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <ShippingLabelModal open={labelOpen} trackingNumber={created?.trackingNumber ?? ''} onClose={() => setLabelOpen(false)} />
    </section>
  );
}

function FormSectionTitle({ step, title, icon: Icon }: { step: number; title: string; icon: typeof Package }) {
  return (
    <div className="mt-8 flex items-center gap-3 first:mt-0 border-b border-navy-100 pb-3">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-900 text-white">
        <Icon className="h-4 w-4" />
      </div>
      <span className="font-display text-base font-bold text-navy-900">
        Step {step} · {title}
      </span>
    </div>
  );
}

function Input({
  label,
  name,
  placeholder,
  type = 'text',
  required = false,
  step,
  min,
}: {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  step?: string;
  min?: string;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-navy-500">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        step={step}
        min={min}
        className="mt-2 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
      />
    </div>
  );
}

function Select({
  label,
  name,
  defaultValue,
  children,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs font-bold uppercase tracking-wider text-navy-500">{label}</label>
      <select
        name={name}
        defaultValue={defaultValue}
        className="mt-2 h-11 w-full rounded-xl border border-navy-200 bg-white px-3.5 text-sm text-navy-900 focus:border-accent-400 focus:outline-none focus:ring-2 focus:ring-accent-400/30"
      >
        {children}
      </select>
    </div>
  );
}
