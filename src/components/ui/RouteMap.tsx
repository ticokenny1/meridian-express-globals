import { Plane, PackageCheck, MapPin } from 'lucide-react';

const CITY_COORDS: Record<string, { lat: number; lon: number }> = {
  'Brooklyn, NY': { lat: 40.7, lon: -74.0 },
  'London, United Kingdom': { lat: 51.5, lon: -0.13 },
  Singapore: { lat: 1.35, lon: 103.8 },
  'Sydney, Australia': { lat: -33.87, lon: 151.2 },
  'Frankfurt, Germany': { lat: 50.1, lon: 8.68 },
  'Tokyo, Japan': { lat: 35.68, lon: 139.7 },
};

const W = 800;
const H = 400;

function project(lat: number, lon: number) {
  return { x: ((lon + 180) / 360) * W, y: ((90 - lat) / 180) * H };
}

function qPoint(p0: { x: number; y: number }, c: { x: number; y: number }, p1: { x: number; y: number }, t: number) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * c.x + t * t * p1.x,
    y: u * u * p0.y + 2 * u * t * c.y + t * t * p1.y,
  };
}

function qAngle(p0: { x: number; y: number }, c: { x: number; y: number }, p1: { x: number; y: number }, t: number) {
  const u = 1 - t;
  const dx = 2 * u * (c.x - p0.x) + 2 * t * (p1.x - c.x);
  const dy = 2 * u * (c.y - p0.y) + 2 * t * (p1.y - c.y);
  return (Math.atan2(dy, dx) * 180) / Math.PI;
}

type RouteMapProps = {
  origin: string;
  destination: string;
  progress: number;
  currentDetail: string;
};

export function RouteMap({ origin, destination, progress, currentDetail }: RouteMapProps) {
  const from = CITY_COORDS[origin];
  const to = CITY_COORDS[destination];
  if (!from || !to) return null;

  const p0 = project(from.lat, from.lon);
  const p1 = project(to.lat, to.lon);
  const mid = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
  const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  const c = { x: mid.x, y: mid.y - dist * 0.22 };
  const d = `M ${p0.x} ${p0.y} Q ${c.x} ${c.y} ${p1.x} ${p1.y}`;

  const clamped = Math.min(Math.max(progress, 0), 1);
  const pos = qPoint(p0, c, p1, clamped);
  const angle = qAngle(p0, c, p1, clamped);
  const moving = clamped > 0.02 && clamped < 0.98;

  const shortLabel = (s: string) => s.split(',')[0];

  return (
    <div className="relative overflow-hidden rounded-xl bg-navy-950">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-52 w-full sm:h-60" role="img" aria-label={`Route map from ${origin} to ${destination}`}>
        {/* graticule */}
        {Array.from({ length: 7 }, (_, i) => (
          <line key={`h${i}`} x1={0} x2={W} y1={(H / 6) * i} y2={(H / 6) * i} stroke="#ffffff" strokeOpacity={0.06} />
        ))}
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`v${i}`} y1={0} y2={H} x1={(W / 12) * i} x2={(W / 12) * i} stroke="#ffffff" strokeOpacity={0.06} />
        ))}

        {/* full route (faint) */}
        <path d={d} fill="none" stroke="#ffffff" strokeOpacity={0.25} strokeWidth={2.5} strokeDasharray="1 7" strokeLinecap="round" />
        {/* traveled route */}
        <path d={d} fill="none" stroke="#f9600f" strokeWidth={3.5} strokeLinecap="round" pathLength={1} strokeDasharray={`${clamped} 1`} />

        {/* origin + destination */}
        <circle cx={p0.x} cy={p0.y} r={9} fill="#f9600f" fillOpacity={0.2} />
        <circle cx={p0.x} cy={p0.y} r={4.5} fill="#ffffff" />
        <text x={p0.x} y={p0.y - 16} textAnchor="middle" className="fill-white text-[15px] font-bold" style={{ fontSize: 15, fontWeight: 700 }}>
          {shortLabel(origin)}
        </text>

        <circle cx={p1.x} cy={p1.y} r={9} fill="#22c55e" fillOpacity={0.2} />
        <circle cx={p1.x} cy={p1.y} r={4.5} fill="#22c55e" />
        <text x={p1.x} y={p1.y - 16} textAnchor="middle" className="fill-white" style={{ fontSize: 15, fontWeight: 700 }}>
          {shortLabel(destination)}
        </text>

        {/* moving marker */}
        {moving && (
          <g transform={`translate(${pos.x} ${pos.y})`}>
            <circle r={18} fill="#f9600f" fillOpacity={0.25}>
              <animate attributeName="r" values="14;26;14" dur="2s" repeatCount="indefinite" />
              <animate attributeName="fill-opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
            </circle>
            <g transform={`rotate(${angle})`}>
              <path
                d="M 12 0 L -9 8 L -5 0 L -9 -8 Z"
                fill="#f9600f"
                stroke="#ffffff"
                strokeWidth={1.5}
              />
            </g>
          </g>
        )}

        {/* delivered marker */}
        {clamped >= 0.98 && (
          <g transform={`translate(${p1.x} ${p1.y})`}>
            <circle r={13} fill="#22c55e" fillOpacity={0.25}>
              <animate attributeName="r" values="11;20;11" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle r={7} fill="#22c55e" />
          </g>
        )}
      </svg>

      {/* overlay chips */}
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
        <MapPin className="h-3 w-3 text-accent-400" />
        {currentDetail}
      </div>
      <div className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
        {moving ? <Plane className="h-3 w-3 text-accent-400" /> : <PackageCheck className="h-3 w-3 text-green-400" />}
        {moving ? 'In flight / on route' : clamped >= 0.98 ? 'Delivered' : 'Awaiting pickup'}
      </div>
    </div>
  );
}
