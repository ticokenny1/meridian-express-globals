import { useEffect, useState } from 'react';
import { Printer, Loader2, AlertCircle, X, FileText } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { supabase } from '@/lib/supabase';
import { LogoMark } from '@/components/ui/Logo';

type LabelData = {
  tracking_number: string;
  service: string;
  sender_name: string;
  origin_address: string;
  origin_city: string;
  origin_country: string;
  recipient_name: string;
  dest_address: string;
  dest_city: string;
  dest_country: string;
  weight_kg: number;
  created_at: string;
};

type LabelShipment = LabelData & { id: string };

export function ShippingLabelModal({
  open,
  trackingNumber,
  onClose,
}: {
  open: boolean;
  trackingNumber: string;
  onClose: () => void;
}) {
  const [data, setData] = useState<LabelShipment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!open || !trackingNumber) return;
    let cancelled = false;
    setLoading(true);
    setError(false);
    setData(null);
    supabase
      .from('shipments')
      .select(
        `id, tracking_number, service, sender_name, origin_address, origin_city, origin_country,
         recipient_name, dest_address, dest_city, dest_country, weight_kg, created_at`,
      )
      .eq('tracking_number', trackingNumber)
      .maybeSingle()
      .then(({ data: row }) => {
        if (cancelled) return;
        setData((row as LabelShipment) ?? null);
        setError(!row);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, trackingNumber]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 print:static print:block">
      <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm animate-fade-in print:hidden" onClick={onClose} />
      <div className="relative w-full max-w-lg animate-scale-in rounded-3xl bg-white shadow-2xl print:max-w-none print:animate-none print:shadow-none">
        <div className="flex items-center justify-between border-b border-navy-100 px-6 py-4 print:hidden">
          <h3 className="font-display flex items-center gap-2 text-lg font-bold text-navy-900">
            <FileText className="h-5 w-5 text-accent-600" />
            Shipping label
          </h3>
          <button
            onClick={onClose}
            aria-label="Close label"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-navy-500 hover:bg-navy-50 hover:text-navy-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 print:p-0">
          {loading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="h-6 w-6 animate-spin text-navy-400" />
            </div>
          ) : error || !data ? (
            <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
              <p className="text-sm font-semibold text-red-800">
                Couldn't load that shipment. Check the tracking number and try again.
              </p>
            </div>
          ) : (
            <LabelBody data={data} />
          )}
        </div>

        {!loading && !error && data && (
          <div className="flex justify-end gap-3 border-t border-navy-100 px-6 py-4 print:hidden">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              Print label
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function LabelBody({ data }: { data: LabelData }) {
  const barcode = data.tracking_number.replace(/\D/g, '').split('').map(Number);
  return (
    <div className="rounded-2xl border-2 border-navy-900 bg-white">
      {/* Header strip */}
      <div className="flex items-center justify-between bg-navy-900 px-5 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <LogoMark className="h-7 w-7" />
          <span className="font-display text-sm font-extrabold uppercase tracking-wider">Meridian Express</span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-accent-400">{data.service}</span>
      </div>

      <div className="px-5 py-4">
        {/* Tracking number + barcode */}
        <div className="text-center">
          <div className="font-display text-xl font-extrabold tracking-wide text-navy-900">
            {data.tracking_number}
          </div>
          <div className="mt-2 flex items-end justify-center gap-[2px]" aria-hidden>
            {barcode.map((d, i) => (
              <div
                key={i}
                className="w-[3px] bg-navy-900"
                style={{ height: 28 + (d % 4) * 5, opacity: i % 2 ? 0.55 : 1 }}
              />
            ))}
          </div>
        </div>

        {/* Addresses */}
        <div className="mt-5 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-navy-50/70 p-3.5">
            <div className="text-[10px] font-bold uppercase tracking-widest text-navy-500">From</div>
            <div className="mt-1 text-sm font-bold text-navy-900">{data.sender_name}</div>
            <div className="text-xs leading-relaxed text-navy-600">
              {data.origin_address}
              <br />
              {data.origin_city}, {data.origin_country}
            </div>
          </div>
          <div className="rounded-xl border-2 border-accent-500 bg-accent-50/60 p-3.5">
            <div className="text-[10px] font-bold uppercase tracking-widest text-accent-700">To</div>
            <div className="mt-1 text-sm font-bold text-navy-900">{data.recipient_name}</div>
            <div className="text-xs leading-relaxed text-navy-600">
              {data.dest_address}
              <br />
              {data.dest_city}, {data.dest_country}
            </div>
          </div>
        </div>

        {/* Meta row */}
        <div className="mt-4 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg border border-navy-100 px-2 py-2">
            <div className="text-[9px] font-bold uppercase tracking-widest text-navy-400">Weight</div>
            <div className="text-xs font-bold text-navy-900">{data.weight_kg} kg</div>
          </div>
          <div className="rounded-lg border border-navy-100 px-2 py-2">
            <div className="text-[9px] font-bold uppercase tracking-widest text-navy-400">Ship date</div>
            <div className="text-xs font-bold text-navy-900">
              {new Date(data.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
          </div>
          <div className="rounded-lg border border-navy-100 px-2 py-2">
            <div className="text-[9px] font-bold uppercase tracking-widest text-navy-400">Reference</div>
            <div className="text-xs font-bold text-navy-900">{data.tracking_number.slice(-4)}</div>
          </div>
        </div>

        <p className="mt-4 text-center text-[9px] text-navy-400">
          Scan at every checkpoint · meridianexpressglobals@gmail.com · +1 (262) 374-5619
        </p>
      </div>
    </div>
  );
}
