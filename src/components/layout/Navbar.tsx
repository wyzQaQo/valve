'use client';

import { useState, useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { List, X, CaretDown } from '@phosphor-icons/react';
import { BASE_TYPES, INDUSTRIES } from '@/data/valves';

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    {
      key: 'blueOcean',
      label: t('blueOcean'),
      href: '/products/super-duplex-cryogenic-valve',
      mega: false,
    },
    {
      key: 'products',
      label: t('products'),
      href: '/products',
      mega: true,
      items: BASE_TYPES.slice(0, 8).map((b) => ({
        label: b.name,
        href: `/products/${b.slug}`,
        desc: b.desc,
      })),
    },
    {
      key: 'industries',
      label: t('industries'),
      href: '/industries',
      mega: true,
      items: INDUSTRIES.map((i) => ({
        label: i.name,
        href: `/industries/${i.slug}`,
        desc: i.tagline,
      })),
    },
    { key: 'solutions', label: t('solutions'), href: '/solutions', mega: false },
  ];

  const handleMouseEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(key);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveMenu(null), 150);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[50] transition-all duration-300 ${
          scrolled
            ? 'bg-[#040d1a]/95 backdrop-blur-xl border-b border-[rgba(14,165,233,0.14)]'
            : 'bg-[#040d1a]/70 backdrop-blur-md'
        }`}
        style={{ height: '72px' }}
      >
        <div className="container-grid h-full flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <img
              src="/logo.svg"
              alt="100valves logo"
              width={30}
              height={30}
              className="rounded-md"
            />
            <span className="text-[var(--text-primary)] font-bold text-lg tracking-tight" dir="ltr">
              100<span className="text-[var(--accent)]">valves</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => (item.mega ? handleMouseEnter(item.key) : undefined)}
                onMouseLeave={() => (item.mega ? handleMouseLeave() : undefined)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeMenu === item.key
                      ? 'text-[var(--accent)] bg-[rgba(14,165,233,0.08)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                  {item.mega && (
                    <CaretDown
                      size={14}
                      className={`transition-transform duration-200 ${activeMenu === item.key ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  )}
                </Link>

                <AnimatePresence>
                  {item.mega && activeMenu === item.key && (
                    <motion.div
                      initial={reduce ? false : { opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-full start-1/2 -translate-x-1/2 mt-1 w-[520px] bg-[#07142b]/98 backdrop-blur-xl border border-[rgba(14,165,233,0.18)] rounded-xl shadow-2xl p-4"
                      onMouseEnter={() => handleMouseEnter(item.key)}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="grid grid-cols-2 gap-1.5">
                        {item.items?.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            className="group flex flex-col gap-0.5 p-3 rounded-lg hover:bg-[rgba(14,165,233,0.08)] transition-colors duration-150"
                          >
                            <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                              {sub.label}
                            </span>
                            <span className="text-xs text-[var(--text-muted)] line-clamp-1">
                              {sub.desc}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t border-[rgba(14,165,233,0.12)] flex justify-end">
                        <Link href={item.href} className="text-xs text-[var(--accent)] hover:underline">
                          {t('viewAll', { item: item.label })}
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Desktop Language + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="flex items-center gap-1 border-e border-[var(--border)] pe-3">
              {routing.locales.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => router.replace(pathname, { locale: loc })}
                  className={`px-2 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                    loc === locale
                      ? 'bg-[var(--accent)]/20 text-[var(--accent)] border border-[var(--accent)]/40'
                      : 'text-[var(--text-secondary)] hover:text-white'
                  }`}
                >
                  {loc.toUpperCase()}
                </button>
              ))}
            </div>
            <Link
              href="/contact"
              className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {t('contact')}
            </Link>
            <Link
              href="/rfq"
              className="flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-white text-sm font-semibold rounded-lg hover:bg-[#0284c7] active:scale-[0.98] transition-all duration-150"
            >
              {t('requestQuote')}
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <List size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reduce ? false : { opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[49] bg-[#040d1a]/98 backdrop-blur-xl pt-[72px] lg:hidden overflow-y-auto"
          >
            <div className="container-grid py-6 flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-[var(--text-primary)] font-medium border border-[var(--border)] hover:border-[var(--border-strong)] hover:bg-white/5 transition-all"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-4 py-3.5 rounded-xl text-[var(--text-primary)] font-medium border border-[var(--border)]"
              >
                {t('contact')}
              </Link>
              <div className="flex flex-wrap gap-2 py-3">
                {routing.locales.map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      router.replace(pathname, { locale: loc });
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono border ${
                      loc === locale
                        ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                        : 'border-[var(--border)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {loc.toUpperCase()}
                  </button>
                ))}
              </div>
              <Link
                href="/rfq"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 px-4 py-4 bg-[var(--accent)] text-white font-semibold rounded-xl"
              >
                {t('requestQuote')}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
