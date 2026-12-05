export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
  featured?: { label: string; href: string; description: string };
};

export const navigation: NavItem[] = [
  {
    label: 'Shipping',
    href: '#shipping',
    featured: {
      label: 'Ship Now',
      href: '#shipping',
      description: 'Create a shipment in under two minutes with instant rates and pickup scheduling.',
    },
    children: [
      { label: 'Create a Shipment', href: '#shipping', description: 'Book a pickup and print labels' },
      { label: 'Shipping Rates', href: '#rates', description: 'Compare services and pricing' },
      { label: 'Transit Times', href: '#transit', description: 'Estimate delivery windows' },
      { label: 'Schedule a Pickup', href: '#shipping', description: 'Collection from your address' },
      { label: 'Manage Shipments', href: '#shipping', description: 'Edit, cancel or reroute' },
      { label: 'International Shipping', href: '#international', description: 'Customs and cross-border' },
      { label: 'Freight Shipping', href: '#international', description: 'Pallet, air and ocean freight' },
      { label: 'Packaging Supplies', href: '#shipping', description: 'Boxes, sleeves and labels' },
    ],
  },
  {
    label: 'Tracking',
    href: '#tracking',
    children: [
      { label: 'Track by Tracking Number', href: '#tracking', description: 'Real-time status updates' },
      { label: 'Track by Reference', href: '#tracking', description: 'Use your order reference' },
      { label: 'Advanced Tracking', href: '#tracking', description: 'Multi-shipment dashboard' },
      { label: 'Proof of Delivery', href: '#tracking', description: 'Signed delivery receipts' },
      { label: 'Notifications', href: '#tracking', description: 'Email and SMS alerts' },
    ],
  },
  {
    label: 'Support',
    href: '#contact',
    children: [
      { label: 'Help Center', href: '#faq', description: 'Guides and how-tos' },
      { label: 'File a Claim', href: '#contact', description: 'Report loss or damage' },
      { label: 'Service Alerts', href: '#news', description: 'Disruption notifications' },
      { label: 'Contact Us', href: '#contact', description: 'Talk to a specialist' },
      { label: 'FAQs', href: '#faq', description: 'Common questions answered' },
    ],
  },
  {
    label: 'Locations',
    href: '#locations',
    children: [
      { label: 'Find a Drop Point', href: '#locations', description: '2,400+ service points' },
      { label: 'Self-Service Lockers', href: '#locations', description: '24/7 pickup and drop-off' },
      { label: 'Authorized Ship Centers', href: '#locations', description: 'Packing and shipping' },
      { label: 'Service Point Map', href: '#locations', description: 'Interactive global map' },
    ],
  },
  {
    label: 'Business Solutions',
    href: '#business',
    children: [
      { label: 'Enterprise Accounts', href: '#business', description: 'Volume pricing and SLAs' },
      { label: 'Integration & API', href: '#business', description: 'Connect your stack' },
      { label: 'Warehouse & Fulfilment', href: '#business', description: '3PL and storage' },
      { label: 'Returns Management', href: '#business', description: 'Reverse logistics' },
      { label: 'Customs Brokerage', href: '#business', description: 'Clearance expertise' },
    ],
  },
  {
    label: 'About Us',
    href: '#about',
    children: [
      { label: 'Our Company', href: '#about', description: 'The Meridian story' },
      { label: 'Sustainability', href: '#about', description: 'Our climate commitments' },
      { label: 'Careers', href: '#about', description: 'Join 48,000 team members' },
      { label: 'Newsroom', href: '#news', description: 'Press and announcements' },
      { label: 'Investor Relations', href: '#about', description: 'Performance and reports' },
    ],
  },
];

export type Service = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  deliveryWindow: string;
  maxWeight: string;
  features: string[];
  popular?: boolean;
};

export const services: Service[] = [
  {
    id: 'same-day',
    name: 'Meridian Sprint',
    tagline: 'Same-day, point-to-point',
    description: 'Dedicated courier for urgent documents and high-value parcels within major metros.',
    deliveryWindow: 'Same day',
    maxWeight: '25 kg',
    features: ['Dedicated courier', 'Live GPS tracking', 'Signature on delivery', '2-hour pickup SLA'],
  },
  {
    id: 'express',
    name: 'Meridian Express',
    tagline: 'Next-day international',
    description: 'Time-definite express delivery to 220+ countries with end-of-day commitment.',
    deliveryWindow: '1–2 business days',
    maxWeight: '68 kg',
    features: ['Time-definite delivery', 'Customs clearance', 'Proactive monitoring', 'Money-back guarantee'],
    popular: true,
  },
  {
    id: 'priority',
    name: 'Meridian Priority',
    tagline: '2–3 day standard air',
    description: 'Balanced speed and value for cross-border shipments with day-definite delivery.',
    deliveryWindow: '2–3 business days',
    maxWeight: '68 kg',
    features: ['Day-definite delivery', 'Flight routing', 'Tracking visibility', 'Flexible pickup'],
  },
  {
    id: 'economy',
    name: 'Meridian Economy',
    tagline: '4–5 day deferred',
    description: 'Cost-efficient deferred air for less time-sensitive international shipments.',
    deliveryWindow: '4–5 business days',
    maxWeight: '68 kg',
    features: ['Deferred routing', 'Lower cost', 'Full tracking', 'Volume discounts'],
  },
  {
    id: 'freight',
    name: 'Meridian Freight',
    tagline: 'Air, ocean & road freight',
    description: 'Palletised and container cargo with dedicated account management and customs.',
    deliveryWindow: '3–10 business days',
    maxWeight: 'Unlimited',
    features: ['Air & ocean freight', 'LTL and FTL', 'Customs brokerage', 'Dedicated coordinator'],
  },
  {
    id: 'returns',
    name: 'Meridian Returns',
    tagline: 'Reverse logistics',
    description: 'Pre-paid return labels, pickup scheduling and consolidated return hubs.',
    deliveryWindow: '3–6 business days',
    maxWeight: '30 kg',
    features: ['Pre-paid labels', 'Pickup or drop-off', 'Return hubs', 'Refund automation'],
  },
];

export type RateRow = {
  origin: string;
  destination: string;
  service: string;
  delivery: string;
  price: string;
};

export const rateRows: RateRow[] = [
  { origin: 'New York, US', destination: 'London, UK', service: 'Express', delivery: '1 day', price: '$48.20' },
  { origin: 'Singapore', destination: 'Sydney, AU', service: 'Priority', delivery: '2 days', price: '$52.90' },
  { origin: 'Frankfurt, DE', destination: 'Tokyo, JP', service: 'Express', delivery: '1 day', price: '$63.40' },
  { origin: 'Dubai, AE', destination: 'Mumbai, IN', service: 'Priority', delivery: '2 days', price: '$29.75' },
  { origin: 'Los Angeles, US', destination: 'Hong Kong', service: 'Economy', delivery: '4 days', price: '$36.10' },
  { origin: 'São Paulo, BR', destination: 'Lisbon, PT', service: 'Economy', delivery: '5 days', price: '$58.60' },
];

export type Region = {
  name: string;
  countries: number;
  hubs: number;
  avgDelivery: string;
};

export const regions: Region[] = [
  { name: 'North America', countries: 3, hubs: 18, avgDelivery: '1.0 days' },
  { name: 'Europe', countries: 44, hubs: 27, avgDelivery: '1.2 days' },
  { name: 'Asia Pacific', countries: 38, hubs: 31, avgDelivery: '1.6 days' },
  { name: 'Latin America', countries: 33, hubs: 12, avgDelivery: '2.1 days' },
  { name: 'Middle East & Africa', countries: 62, hubs: 14, avgDelivery: '2.4 days' },
];

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: '220+', label: 'Countries served' },
  { value: '48,000', label: 'Team members' },
  { value: '17M', label: 'Shipments per day' },
  { value: '2,400+', label: 'Service points' },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'Meridian replaced three carriers across our European operations. We cut average transit time by 28% and the integration took a week.',
    name: 'Anika Sharma',
    role: 'VP Operations',
    company: 'Northwind Commerce',
  },
  {
    quote:
      'Their express service saved a $1.2M product launch. The package cleared customs in Frankfurt and arrived in Berlin 19 hours after pickup.',
    name: 'Daniel Okafor',
    role: 'Head of Logistics',
    company: 'Atlas Hardware',
  },
  {
    quote:
      'The tracking visibility is the best we have seen. Our support team finally stopped answering "where is my order?" calls.',
    name: 'Mei Lin Chen',
    role: 'Director of CX',
    company: 'Lumen Retail Group',
  },
];

export type NewsItem = {
  category: string;
  date: string;
  title: string;
  excerpt: string;
};

export const newsItems: NewsItem[] = [
  {
    category: 'Network',
    date: 'Nov 14, 2026',
    title: 'Meridian opens automated air hub in Singapore',
    excerpt:
      'The 42,000 m² facility doubles Asia-Pacific sortation capacity and introduces AI-driven parcel routing.',
  },
  {
    category: 'Sustainability',
    date: 'Oct 28, 2026',
    title: 'Fleet electrification reaches 40% across Europe',
    excerpt:
      '1,800 electric vans now operate in 22 European cities, cutting last-mile emissions by 61% per package.',
  },
  {
    category: 'Product',
    date: 'Oct 09, 2026',
    title: 'New returns dashboard for enterprise customers',
    excerpt:
      'A unified view of inbound returns, refund status and reverse logistics analytics is now live for all business accounts.',
  },
];

export type LocationPoint = {
  city: string;
  country: string;
  address: string;
  hours: string;
  type: 'Hub' | 'Service Point' | 'Locker';
};

export const locationPoints: LocationPoint[] = [
  { city: 'New York', country: 'United States', address: '520 W 34th St, Manhattan', hours: 'Mon–Sat · 07:00–22:00', type: 'Hub' },
  { city: 'London', country: 'United Kingdom', address: '1 King Street, Mayfair', hours: 'Mon–Sun · 06:00–23:00', type: 'Service Point' },
  { city: 'Singapore', country: 'Singapore', address: 'Changi Airfreight Centre', hours: '24 / 7', type: 'Hub' },
  { city: 'Frankfurt', country: 'Germany', address: 'Cargo City Süd, Terminal 2', hours: '24 / 7', type: 'Hub' },
  { city: 'Dubai', country: 'UAE', address: 'Jebel Ali Free Zone, Block 9', hours: 'Mon–Sun · 06:00–23:00', type: 'Service Point' },
  { city: 'Tokyo', country: 'Japan', address: 'Narita Airport Cargo Bldg 3', hours: '24 / 7', type: 'Hub' },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: 'How do I track a shipment?',
    a: 'Enter any tracking number or reference in the tracking tool above. You will see the full journey, estimated delivery, and proof of delivery once complete.',
  },
  {
    q: 'What is the maximum weight per package?',
    a: 'For express air services the maximum is 68 kg per package. Freight services handle unlimited weight with palletised or containerised cargo.',
  },
  {
    q: 'Do you handle customs clearance?',
    a: 'Yes. Every international shipment includes standard customs clearance. Our brokerage team handles complex or high-value declarations for enterprise accounts.',
  },
  {
    q: 'Can I schedule a pickup?',
    a: 'Pickups can be scheduled during shipment creation or separately from your dashboard. Same-day pickup is available in 90+ metros for orders before 14:00 local time.',
  },
  {
    q: 'Is there a money-back guarantee?',
    a: 'Meridian Express includes a time-definite money-back guarantee. If we miss the committed delivery time, we refund the transportation charge.',
  },
  {
    q: 'How do I open a business account?',
    a: 'Apply through the Business Solutions section. Approval typically takes one business day, after which you get volume pricing, a dedicated coordinator and API access.',
  },
];
