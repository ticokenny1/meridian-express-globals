export type LegalSection = { heading: string; body: string[] };

export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legalDocs: LegalDoc[] = [
  {
    slug: 'terms',
    title: 'Terms of Use',
    updated: 'December 4, 2026',
    intro:
      'These Terms govern your use of the Meridian Express website and services. By booking a shipment or creating an account, you agree to them.',
    sections: [
      {
        heading: '1. About us',
        body: [
          'Meridian Express ("we", "us") provides international courier and logistics services, including express parcel delivery, freight, and returns management. Contact: meridianexpressglobals@gmail.com or +1 (262) 374-5619.',
        ],
      },
      {
        heading: '2. Accounts',
        body: [
          'You must provide accurate information when creating an account and keep your password confidential. You are responsible for all activity under your account. We may suspend accounts used for fraud, abuse, or shipment of prohibited items.',
        ],
      },
      {
        heading: '3. Shipments and prohibited items',
        body: [
          'You must not ship illegal, dangerous, perishable, or restricted goods including weapons, narcotics, counterfeit goods, and undeclared high-value items. We may inspect shipments and refuse or return non-compliant packages at the sender\'s cost.',
        ],
      },
      {
        heading: '4. Rates, quotes and payment',
        body: [
          'Quotes are based on the weight, dimensions, service level, and route you provide. Final charges may differ if the measured or actual weight differs from declared details. Payment is due at booking unless a business account with credit terms exists.',
        ],
      },
      {
        heading: '5. Delivery and delays',
        body: [
          'Delivery times are estimates, not guarantees, except where a money-back service guarantee is explicitly stated for the selected service. Delays caused by customs, weather, force majeure, or incorrect address information do not qualify for refunds.',
        ],
      },
      {
        heading: '6. Liability',
        body: [
          'Our liability for loss, damage, or delay is limited to the greater of $100 or the declared value of the shipment, unless extended coverage was purchased. Claims must be filed within 30 days of delivery (or expected delivery). We are not liable for consequential damages.',
        ],
      },
      {
        heading: '7. Claims',
        body: [
          'To file a claim, contact meridianexpressglobals@gmail.com with your tracking number, a description of the contents, and the declared value. We respond to all claims within one business week.',
        ],
      },
      {
        heading: '8. Changes to these terms',
        body: [
          'We may update these Terms from time to time. Continued use of the website or services after changes are posted constitutes acceptance of the updated Terms.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    updated: 'December 4, 2026',
    intro:
      'This policy explains what personal data we collect, why, and how we protect it. We collect only what is needed to move your shipments and run the service.',
    sections: [
      {
        heading: '1. What we collect',
        body: [
          'Account data: your name and email address when you register.',
          'Shipment data: sender and recipient names, email addresses, addresses, package contents, weight, and dimensions — provided by you at booking.',
          'Tracking data: scan events, status updates, and locations recorded as your shipment moves.',
          'Usage data: basic technical information (browser type, pages visited) to keep the site working.',
        ],
      },
      {
        heading: '2. How we use it',
        body: [
          'To create and deliver shipments, generate tracking numbers and labels, keep you updated on delivery status, provide customer support, prevent fraud, and meet customs and legal obligations.',
          'We do not sell your personal data to anyone.',
        ],
      },
      {
        heading: '3. Who we share it with',
        body: [
          'Only with service providers strictly necessary to deliver your shipment (customs authorities, carriers in destination countries, and our secure hosting provider). Each is bound to use the data solely for that shipment.',
        ],
      },
      {
        heading: '4. How we protect it',
        body: [
          'Data is stored in a secured, access-controlled database. Shipment records are visible only to the account that created them and to authorized Meridian staff. All traffic is encrypted in transit.',
        ],
      },
      {
        heading: '5. How long we keep it',
        body: [
          'Account and shipment records are kept for as long as your account is active and for the period required by customs and tax regulations (typically 5 years), after which they are deleted.',
        ],
      },
      {
        heading: '6. Your rights',
        body: [
          'You can request a copy of your data, correction of inaccuracies, or deletion of your account and records by emailing meridianexpressglobals@gmail.com. We respond within 30 days.',
        ],
      },
      {
        heading: '7. Contact',
        body: ['Privacy questions: meridianexpressglobals@gmail.com.'],
      },
    ],
  },
  {
    slug: 'cookies',
    title: 'Cookie Notice',
    updated: 'December 4, 2026',
    intro:
      'We use a minimal set of cookies and similar technologies to keep the site secure and working. We do not use advertising or third-party tracking cookies.',
    sections: [
      {
        heading: '1. Essential cookies',
        body: [
          'Session and security cookies keep you signed in, protect your account, and remember your preferences (such as country selection). These are required for the site to function and cannot be disabled.',
        ],
      },
      {
        heading: '2. What we do NOT use',
        body: [
          'No advertising cookies, no cross-site trackers, no social media pixels, and no data brokers. Your browsing on this site is not shared with advertisers.',
        ],
      },
      {
        heading: '3. Managing cookies',
        body: [
          'You can clear or block cookies in your browser settings. Blocking essential cookies will prevent sign-in and booking from working.',
        ],
      },
      {
        heading: '4. Questions',
        body: ['Contact meridianexpressglobals@gmail.com for anything related to this notice.'],
      },
    ],
  },
  {
    slug: 'accessibility',
    title: 'Accessibility',
    updated: 'December 4, 2026',
    intro:
      'We are committed to making this website usable by everyone, including customers using assistive technologies.',
    sections: [
      {
        heading: '1. Our standard',
        body: [
          'We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA, including readable text contrast, keyboard navigation, labeled form fields, and screen-reader-friendly structure.',
        ],
      },
      {
        heading: '2. Feedback',
        body: [
          'If any part of this site creates a barrier for you, email meridianexpressglobals@gmail.com or call +1 (262) 374-5619. We will work with you to provide the information or service in an accessible format.',
        ],
      },
    ],
  },
  {
    slug: 'sitemap',
    title: 'Site Map',
    updated: 'December 4, 2026',
    intro: 'Every page and section of the Meridian Express website, at a glance.',
    sections: [
      {
        heading: 'Main sections',
        body: [
          'Home — overview, quick tracking and quote tools',
          'Shipping — service tiers: Sprint, Express, Priority, Economy, Freight, Returns',
          'Ship Now — book a shipment in four steps',
          'Tracking — live shipment tracking with route map',
          'Rates — transparent lane pricing and transit time calculator',
          'Your Account — shipment history for signed-in customers',
          'Locations — global hubs, service points and lockers',
        ],
      },
      {
        heading: 'Company',
        body: [
          'Global Reach — regional network performance',
          'Why Choose Us — what sets Meridian apart',
          'Business Solutions — enterprise accounts, API, fulfilment',
          'Newsroom — press and announcements',
          'Contact — phone, email and message form',
        ],
      },
    ],
  },
];
