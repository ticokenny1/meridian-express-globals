import { useEffect, useState } from 'react';
import {
  Package,
  Loader2,
  AlertCircle,
  MapPin,
  Clock,
  LayoutDashboard,
  FileText,
  RefreshCw,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { supabase, useAuth } from '@/lib/supabase';
import { AuthModal } from '@/components/AuthModal';
import { ShippingLabelModal } from '@/components/ui/ShippingLabel';
import { cn } from '@/lib/utils';

type ShipmentRow = {
  id: string;
  tracking_number: string;
  status: string;
  service: string;
  origin_city: string;
  origin_country: string;
  dest_city: string;
  dest_country: string;
  created_at: string;
};

function statusStyle(status: string) {
  if (status === 'Delivered') return 'bg-green-50 text-green-700';
  if (status === 'In transit') return 'bg-accent-50 text-accent-700';
  return 'bg-navy-50 text-navy-700';
}

function statusDot(status: string) {
  if (status === 'Delivered') return 'bg-green-500';
  if (status === 'In transit') return 'bg-accent-500';
  return 'bg-navy-400';
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function Dashboard() {
  const { session, loading } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [labelNumber, setLabelNumber] = useState<string | null>(null);
  const [rows, setRows] = useState<ShipmentRow[] | null>(null);
  const [fetchError, setFetchError] = useState(false);

  const load = async () => {
    if (!session) return;
    setFetchError(false);
    const { data, error } = await supabase
      .from('shipments')
      .select('id, tracking_number, status, service, origin_city, origin_country, dest_city, dest_country, created_at')
      .order('created_at', { ascending: false });
    if (error) {
      setFetchError(true);
      setRows(null);
      return;
    }
    setRows(data ?? []);
  };

  useEffect(() => {
    setRows(null);
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.id]);

  return (
    <section id="dashboard" className="bg-navy-50 py-20 lg:py-28">
      <Container size="wide">
        <SectionHeading
          align="center"
          eyebrow="Your Account"
          title={session ? 'Your shipment history' : 'Manage your shipments'}
          description={
            session
              ? 'Every package you have booked, with live status.'
              : 'Sign in to see your shipment history and booking details.'
          }
        />

        {loading ? (
          <div className="mt-10 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-navy-400" />
          </div>
        ) : !session ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-navy-100 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <h3 className="font-display mt-4 text-lg font-bold text-navy-900">Sign in to continue</h3>
            <p className="mt-1 text-sm text-navy-500">
              Your shipment history, tracking details and bookings live in your account.
            </p>
            <Button className="mt-6 w-full" onClick={() => setAuthOpen(true)}>
              Sign in or create account
            </Button>
          </div>
        ) : fetchError ? (
          <div className="mx-auto mt-10 flex max-w-md items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-6">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
            <div>
              <p className="text-sm font-semibold text-red-800">Could not load your shipments.</p>
              <button className="mt-2 text-sm font-bold text-red-700 underline" onClick={load}>
                Try again
              </button>
            </div>
          </div>
        ) : rows === null ? (
          <div className="mt-10 flex justify-center">
            <Loader2 className="h-6 w-6 animate-spin text-navy-400" />
          </div>
        ) : rows.length === 0 ? (
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-navy-100 bg-white p-8 text-center shadow-sm">
            <Package className="mx-auto h-10 w-10 text-navy-300" />
            <h3 className="font-display mt-4 text-lg font-bold text-navy-900">No shipments yet</h3>
            <p className="mt-1 text-sm text-navy-500">Your booked packages will appear here.</p>
            <Button href="#ship" className="mt-6">
              Create your first shipment
            </Button>
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-4xl space-y-3">
            {rows.map((r) => (
              <a
                key={r.id}
                href="#tracking"
                className="block rounded-2xl border border-navy-100 bg-white p-5 shadow-sm transition-colors hover:border-accent-300"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Package className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-navy-900">{r.tracking_number}</div>
                      <div className="mt-0.5 text-xs text-navy-500">
                        {r.origin_city}, {r.origin_country} → {r.dest_city}, {r.dest_country}
                      </div>
                      <div className="mt-1 flex items-center gap-1 text-[11px] text-navy-400">
                        <Clock className="h-3 w-3" />
                        Booked {fmtDate(r.created_at)} · {r.service}
                      </div>
                    </div>
                  </div>
                  <div
                    className={cn(
                      'flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-xs font-bold sm:self-auto',
                      statusStyle(r.status),
                    )}
                  >
                    <span className={cn('h-1.5 w-1.5 rounded-full', statusDot(r.status))} />
                    {r.status}
                  </div>
                  <button
                    className="flex items-center gap-1.5 self-start rounded-xl border border-navy-200 px-3 py-1.5 text-xs font-bold text-navy-700 transition-colors hover:border-accent-400 hover:text-accent-700 sm:self-auto"
                    onClick={(e) => {
                      e.preventDefault();
                      setLabelNumber(r.tracking_number);
                    }}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Label
                  </button>
                </div>
              </a>
            ))}
          </div>
        )}
      </Container>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <ShippingLabelModal open={!!labelNumber} trackingNumber={labelNumber ?? ''} onClose={() => setLabelNumber(null)} />
    </section>
  );
}

export { fmtDate, statusStyle, statusDot };
