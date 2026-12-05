import { useEffect, useState } from 'react';
import { X, Scale } from 'lucide-react';
import { legalDocs, type LegalDoc } from '@/data/legal';

export function LegalViewer() {
  const [slug, setSlug] = useState<string | null>(null);
  const [pendingSlug, setPendingSlug] = useState<string | null>(null);

  // Open when a legal link is clicked (also handles clicks before this component mounted)
  useEffect(() => {
    const openFor = (target: string) => {
      const hash = target.replace('#', '');
      if (legalDocs.some((d) => d.slug === hash)) {
        setPendingSlug(hash);
      }
    };

    if (window.location.hash) openFor(window.location.hash);

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (href && href.startsWith('#')) openFor(href);
    };
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', () => openFor(window.location.hash));
    return () => {
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    if (pendingSlug) {
      const t = window.setTimeout(() => {
        setSlug(pendingSlug);
        setPendingSlug(null);
      }, 150);
      return () => window.clearTimeout(t);
    }
  }, [pendingSlug]);

  useEffect(() => {
    document.body.style.overflow = slug ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [slug]);

  const doc = legalDocs.find((d) => d.slug === slug) ?? null;

  return (
    <>
      {slug && <Overlay doc={doc} onClose={() => setSlug(null)} />}
    </>
  );
}

function Overlay({ doc, onClose }: { doc: LegalDoc | null; onClose: () => void }) {
  const [tab, setTab] = useState(doc?.slug);

  useEffect(() => {
    setTab(doc?.slug);
  }, [doc]);

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      <div className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative h-full w-full max-w-2xl overflow-y-auto bg-white shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-navy-100 bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy-900 text-white">
              <Scale className="h-4 w-4" />
            </div>
            <span className="font-display text-base font-bold text-navy-900">Legal & Policies</span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close legal pages"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-navy-500 hover:bg-navy-50 hover:text-navy-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="sticky top-[65px] z-10 flex gap-1 overflow-x-auto border-b border-navy-100 bg-white/95 px-4 py-2 backdrop-blur-sm">
          {legalDocs.map((d) => (
            <button
              key={d.slug}
              onClick={() => setTab(d.slug)}
              className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                tab === d.slug ? 'bg-navy-900 text-white' : 'text-navy-600 hover:bg-navy-50'
              }`}
            >
              {d.title}
            </button>
          ))}
        </div>

        {/* Content */}
        {doc && (
          <div className="px-6 py-8 sm:px-10">
            <h2 className="font-display text-2xl font-extrabold text-navy-900">{doc.title}</h2>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy-400">
              Last updated {doc.updated}
            </p>
            <p className="mt-4 rounded-xl bg-navy-50/70 p-4 text-sm leading-relaxed text-navy-700">{doc.intro}</p>

            <div className="mt-8 space-y-8">
              {doc.sections.map((s) => (
                <section key={s.heading}>
                  <h3 className="font-display text-base font-bold text-navy-900">{s.heading}</h3>
                  <div className="mt-2 space-y-2">
                    {s.body.map((p, i) => (
                      <p key={i} className="text-sm leading-relaxed text-navy-600">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <p className="mt-10 border-t border-navy-100 pt-6 text-xs text-navy-400">
              Meridian Express · meridianexpressglobals@gmail.com · +1 (262) 374-5619
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
