const BASE_RATE_BY_SERVICE: Record<string, { base: number; perKg: number }> = {
  'Meridian Sprint': { base: 24, perKg: 6.5 },
  'Meridian Express': { base: 38, perKg: 4.2 },
  'Meridian Priority': { base: 29, perKg: 3.1 },
  'Meridian Economy': { base: 19, perKg: 2.2 },
  'Meridian Freight': { base: 85, perKg: 1.4 },
  'Meridian Returns': { base: 22, perKg: 2.8 },
};

const CONTINENT_INDEX: Array<{ keywords: string[]; multiplier: number }> = [
  { keywords: ['america', 'usa', 'united states', 'canada', 'mexico'], multiplier: 1 },
  { keywords: ['europe', 'germany', 'france', 'uk', 'kingdom', 'spain', 'italy'], multiplier: 1.35 },
  { keywords: ['asia', 'china', 'japan', 'singapore', 'india', 'korea'], multiplier: 1.6 },
  { keywords: ['africa', 'nigeria', 'egypt', 'kenya', 'south africa'], multiplier: 1.85 },
  { keywords: ['australia', 'new zealand', 'pacific'], multiplier: 1.7 },
  { keywords: ['brazil', 'argentina', 'chile', 'latin'], multiplier: 1.5 },
];

function continentMultiplier(country: string): number {
  const c = country.toLowerCase();
  for (const { keywords, multiplier } of CONTINENT_INDEX) {
    if (keywords.some((k) => c.includes(k))) return multiplier;
  }
  return 1.5;
}

export function quotePrice(service: string, weightKg: number, originCountry: string, destCountry: string): number {
  const rate = BASE_RATE_BY_SERVICE[service] ?? BASE_RATE_BY_SERVICE['Meridian Express'];
  const w = Math.max(weightKg, 0.5);
  const distanceFactor = (continentMultiplier(originCountry) + continentMultiplier(destCountry)) / 2;
  const price = (rate.base + w * rate.perKg) * distanceFactor;
  return Math.round(price * 100) / 100;
}

export function formatPrice(usd: number): string {
  return `$${usd.toFixed(2)}`;
}
