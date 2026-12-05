import { useEffect, useState } from 'react';
import {
  ShieldCheck,
  Loader2,
  AlertCircle,
  Package,
  Users,
  RefreshCw,
  ChevronDown,
  Check,
  MapPin,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { supabase, useAuth } from '@/lib/supabase';
import { statusStyle, statusDot, fmtDate } from '@/components/sections/Dashboard';
import { cn } from '@/lib/utils';

type AdminShipment = {
  id: string;
  tracking_number: string;
  status: string;
  service: string;
  sender_name: string;
  recipient_name: string;
  recipient_email: string;
  origin_city: string;
  origin_country: string;
  dest_city: string;
  dest_country: string;
  created_at: string;
  user_id: string;
};

type ProfileRow = {
  id: string;
  full_name: string | null;
  role: string;
  created_at: string;
};

const STATUSES = ['Label created', 'Picked up', 'In transit', 'Delivered'];

export function AdminDashboard() {
  const { session } = useAuth();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [shipments, setShipments] = useState<AdminShipment[] | null>(null);
  const [customers, setCustomers] = useState<ProfileRow[]>([]);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const boot = async () => {
      if (!session) {
        setIsAdmin(false);
        return;
      }
      // One-time claim: the first account to open the admin panel becomes the owner/admin
      const { data: claimData } = await supabase.rpc('claim_first_admin');

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .maybeSingle();
      if (cancelled) return;
      const admin = profile?.role === 'admin' || claimData === true;
      setIsAdmin(admin);
      if (admin) load();
    };
    boot();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session?.user.id]);

  if (!session) return null;
  if (isAdmin === null) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="h-6 w-6 animate-spin text-navy-400" />
      </div>
    );
  }
  if (!isAdmin) return null;

  const load = async () => {
    setError(false);
    const [shipRes, profRes] = await Promise.all([
      supabase
        .from('shipments')
        .select(
          `id, tracking_number, status, service, sender_name, recipient_name, recipient_email,
           origin_city, origin_country, dest_city, dest_country, created_at, user_id`,
        )
        .order('created_at', { ascending: false }),
      supabase.from('profiles').select('id, full_name, role, created_at').order('created_at', { ascending: false }),
    ]);
    if (shipRes.error || profRes.error) {
      setError(true);
      setShipments(null);
      return;
    }
    setShipments(shipRes.data ?? []);
    setCustomers(profRes.data ?? []);
  };

  const updateStatus = async (shipment: AdminShipment, status: string) => {
    setSavingId(shipment.id);
    const { error: upErr } = await supabase.from('shipments').update({ status }).eq('id', shipment.id);
    if (!upErr) {
      await supabase.from('tracking_events').insert({
        shipment_id: shipment.id,
        label: status,
        location: shipment.origin_city,
        detail: `Status updated by dispatch`,
      });
      // Fire-and-forget customer notification
      const notifyPayload = {
        tracking_number: shipment.tracking_number,
        status,
        recipient_email: shipment.recipient_email,
        recipient_name: shipment.recipient_name,
        origin_city: shipment.origin_city,
        dest_city: shipment.dest_city,
      };
      supabase.functions
        .invoke('notify-shipment-status', { body: notifyPayload })
        .catch(() => {/* notification is best-effort */});
      setShipments((prev) => prev?.map((s) => (s.id === shipment.id ? { ...s, status } : s)) ?? prev);
      setSavedId(shipment.id);
      window.setTimeout(() => setSavedId(null), 2000);
    }
    setSavingId(null);
  };

  return (
    <section id="admin" className="bg-white py-20 lg:py-28">
      <Container size="wide">
        <SectionHeading
          align="center"
          eyebrow="Admin"
          title="Operations dashboard"
          description="Every shipment and customer in your network. Update a status and the customer's tracker updates instantly."
        />

        <div className="mx-auto mt-10 max-w-5xl">
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard icon={Package} label="Total shipments" value={shipments?.length ?? 0} />
            <StatCard
              icon={RefreshCw}
              label="In transit"
              value={shipments?.filter((s) => s.status === 'In transit').length ?? 0}
            />
            <StatCard icon={Users} label="Customers" value={customers.filter((c) => c.role === 'customer').length} />
          </div>

          {error && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
              <p className="text-sm font-semibold text-red-800">
                Could not load dashboard data.
                <button className="ml-2 underline" onClick={load}>
                  Retry
                </button>
              </p>
            </div>
          )}

          {/* Shipments */}
          <div className="mt-8 flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-navy-900">Shipments</h3>
            <button className="flex items-center gap-1.5 text-sm font-bold text-accent-600" onClick={load}>
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
          </div>
          <div className="mt-4 space-y-3">
            {shipments?.length === 0 && (
              <p className="rounded-2xl border border-navy-100 bg-navy-50/50 p-6 text-center text-sm text-navy-500">
                No shipments booked yet.
              </p>
            )}
            {shipments?.map((s) => (
              <div key={s.id} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-sm">
                <button
                  className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
                  onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                >
                  <div className="flex items-start gap-4 text-left">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Package className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-navy-900">{s.tracking_number}</div>
                      <div className="mt-0.5 text-xs text-navy-500">
                        {s.sender_name} → {s.recipient_name} · {s.origin_city} → {s.dest_city}
                      </div>
                      <div className="mt-0.5 text-[11px] text-navy-400">
                        Customer: {s.sender_name} · {fmtDate(s.created_at)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold',
                        statusStyle(s.status),
                      )}
                    >
                      <span className={cn('h-1.5 w-1.5 rounded-full', statusDot(s.status))} />
                      {s.status}
                    </div>
                    <ChevronDown
                      className={cn('h-4 w-4 text-navy-400 transition-transform', expanded === s.id && 'rotate-180')}
                    />
                  </div>
                </button>

                {expanded === s.id && (
                  <div className="mt-4 border-t border-navy-50 pt-4">
                    <label className="text-xs font-bold uppercase tracking-wider text-navy-500">
                      Update status (shows on customer's tracker)
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {STATUSES.map((st) => (
                        <button
                          key={st}
                          disabled={savingId === s.id || s.status === st}
                          onClick={() => updateStatus(s, st)}
                          className={cn(
                            'flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors',
                            s.status === st
                              ? 'border-navy-900 bg-navy-900 text-white'
                              : 'border-navy-200 text-navy-700 hover:border-accent-400 hover:text-accent-700',
                          )}
                        >
                          {savingId === s.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : savedId === s.id ? (
                            <Check className="h-3.5 w-3.5 text-green-600" />
                          ) : (
                            <MapPin className="h-3.5 w-3.5" />
                          )}
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Customers */}
          <h3 className="font-display mt-10 text-lg font-bold text-navy-900">Signed-up customers</h3>
          <div className="mt-4 overflow-hidden rounded-2xl border border-navy-100 shadow-sm">
            <div className="grid grid-cols-12 gap-2 border-b border-navy-100 bg-navy-50/60 px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-navy-500">
              <div className="col-span-7">Customer</div>
              <div className="col-span-3">Role</div>
              <div className="col-span-2 text-right">Joined</div>
            </div>
            {customers.map((c) => (
              <div key={c.id} className="grid grid-cols-12 items-center gap-2 border-b border-navy-50 px-5 py-3.5 text-sm last:border-0">
                <div className="col-span-7 font-semibold text-navy-900">{c.full_name ?? 'Unnamed customer'}</div>
                <div className="col-span-3">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-bold',
                      c.role === 'admin' ? 'bg-accent-50 text-accent-700' : 'bg-navy-50 text-navy-600',
                    )}
                  >
                    {c.role === 'admin' && <ShieldCheck className="h-3 w-3" />}
                    {c.role}
                  </span>
                </div>
                <div className="col-span-2 text-right text-xs text-navy-400">
                  {new Date(c.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-navy-400">
            Customer emails are stored securely in the account system and are not exposed to the website.
          </p>
        </div>
      </Container>
    </section>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: typeof Package; label: string; value: number }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-navy-50/50 p-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-display text-2xl font-extrabold text-navy-900">{value}</div>
        <div className="text-xs font-medium text-navy-500">{label}</div>
      </div>
    </div>
  );
}
