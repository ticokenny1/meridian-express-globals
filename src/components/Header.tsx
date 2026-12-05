import { useEffect, useState } from 'react';
import { ChevronDown, Globe, LogOut, Menu, Phone, Search, User, X } from 'lucide-react';
import { navigation } from '@/data/content';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { AuthModal } from '@/components/AuthModal';
import { useAuth, supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const { session } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-navy-950 text-navy-200 lg:block">
        <Container size="wide" className="flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-accent-400" />
              English · United States
            </span>
            <span className="text-navy-400">|</span>
            <a href="#news" className="hover:text-white transition-colors">
              Service alerts: All networks operating normally
            </a>
          </div>
          <div className="flex items-center gap-5">
            <a href="#about" className="hover:text-white transition-colors">Careers</a>
            <a href="#about" className="hover:text-white transition-colors">Investors</a>
            <a href="#about" className="hover:text-white transition-colors">Sustainability</a>
            <a href="tel:+12623745619" className="flex items-center gap-1.5 text-white">
              <Phone className="h-3.5 w-3.5 text-accent-400" />
              +1 (262) 374-5619
            </a>
          </div>
        </Container>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          'border-b transition-all duration-300',
          scrolled
            ? 'border-navy-100 bg-white/95 backdrop-blur-md shadow-sm'
            : 'border-transparent bg-white/80 backdrop-blur-sm',
        )}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <Container size="wide" className="flex h-16 items-center justify-between gap-6">
          <a href="#top" aria-label="Meridian Express home">
            <Logo />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 xl:flex">
            {navigation.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
              >
                <a
                  href={item.href}
                  className={cn(
                    'flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 transition-colors hover:bg-navy-50 hover:text-navy-900',
                    openMenu === item.label && 'bg-navy-50 text-navy-900',
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60" />}
                </a>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              className="hidden h-9 w-9 items-center justify-center rounded-lg text-navy-700 hover:bg-navy-50 lg:flex"
              aria-label="Search"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
            {session ? (
              <button
                onClick={async () => {
                  await supabase.auth.signOut();
                }}
                className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50 sm:flex"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-navy-700 hover:bg-navy-50 sm:flex"
              >
                <User className="h-4 w-4" />
                Sign In
              </button>
            )}
            <Button href="#ship" size="sm" className="hidden sm:inline-flex">
              Ship Now
            </Button>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-lg text-navy-800 hover:bg-navy-50 xl:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>

        {/* Mega menu */}
        {openMenu && (
          <div
            className="absolute inset-x-0 top-full hidden border-t border-navy-100 bg-white shadow-xl xl:block"
            onMouseEnter={() => setOpenMenu(openMenu)}
          >
            <Container size="wide" className="py-8">
              {(() => {
                const item = navigation.find((n) => n.label === openMenu);
                if (!item) return null;
                return (
                  <div className="grid grid-cols-12 gap-8">
                    {item.featured && (
                      <div className="col-span-3">
                        <a
                          href={item.featured.href}
                          className="group block rounded-2xl bg-gradient-to-br from-navy-800 to-navy-950 p-6 text-white transition-transform hover:scale-[1.02]"
                        >
                          <div className="font-display text-xl font-bold">{item.featured.label}</div>
                          <p className="mt-2 text-sm text-navy-200">{item.featured.description}</p>
                          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-400">
                            Get started
                            <ChevronDown className="h-3.5 w-3.5 -rotate-90 transition-transform group-hover:translate-x-1" />
                          </span>
                        </a>
                      </div>
                    )}
                    <div
                      className={cn(
                        'grid gap-x-6 gap-y-1',
                        item.featured ? 'col-span-9 grid-cols-3' : 'col-span-12 grid-cols-4',
                      )}
                    >
                      {item.children?.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="group rounded-xl p-3 transition-colors hover:bg-navy-50"
                        >
                          <div className="text-sm font-bold text-navy-900 group-hover:text-accent-600">
                            {child.label}
                          </div>
                          {child.description && (
                            <div className="mt-1 text-xs text-navy-500">{child.description}</div>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </Container>
          </div>
        )}
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-white shadow-2xl animate-scale-in">
            <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
              <Logo />
              <button
                className="flex h-10 w-10 items-center justify-center rounded-lg text-navy-700 hover:bg-navy-50"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-3 py-4">
              {navigation.map((item) => (
                <div key={item.label} className="border-b border-navy-50">
                  <button
                    className="flex w-full items-center justify-between px-2 py-3.5 text-left text-sm font-bold text-navy-900"
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                    }
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        mobileExpanded === item.label && 'rotate-180',
                      )}
                    />
                  </button>
                  {mobileExpanded === item.label && item.children && (
                    <div className="pb-3 pl-3">
                      {item.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="block rounded-lg px-2 py-2 text-sm text-navy-600 hover:bg-navy-50 hover:text-accent-600"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="mt-4 space-y-2 px-2">
                {session ? (
                  <button
                    onClick={async () => {
                      await supabase.auth.signOut();
                      setMobileOpen(false);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-navy-200 py-3 text-sm font-semibold text-navy-800"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      setAuthOpen(true);
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-navy-200 py-3 text-sm font-semibold text-navy-800"
                  >
                    <User className="h-4 w-4" />
                    Sign In
                  </button>
                )}
                <Button href="#ship" className="w-full" onClick={() => setMobileOpen(false)}>
                  Ship Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </header>
  );
}
