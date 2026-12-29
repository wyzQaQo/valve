'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Gear, Wrench, Cube } from '@phosphor-icons/react';
import { ACTUATIONS, MATERIALS, PRESSURES } from '@/data/valves';

const POPULAR_COMBOS = [
  {
    label: 'Super Duplex F53 Cryogenic Ball Valve Class 600',
    href: '/products/super-duplex-cryogenic-valve/pneumatic-flanged-super-duplex-f53-class600',
  },
  {
    label: 'Cryogenic Extended-Bonnet Gate Valve Class 900',
    href: '/products/super-duplex-cryogenic-valve/manual-flanged-super-duplex-f53-class900',
  },
  {
    label: 'High-Pressure H2 Forged 316L Ball Valve Class 1500',
    href: '/products/super-duplex-cryogenic-valve/electric-butt-weld-316l-class1500',
  },
  {
    label: 'Pneumatic Flanged 316L Ball Valve PN16',
    href: '/products/ball-valve/pneumatic-flanged-316l-pn16',
  },
  {
    label: 'Electric Flanged WCB Gate Valve',
    href: '/products/gate-valve/electric-flanged-wcb',
  },
  {
    label: 'Manual Duplex 2205 Check Valve Class 300',
    href: '/products/check-valve/manual-flanged-duplex-class300',
  },
];

export function SEOParameterSection() {
  const reduce = useReducedMotion();
  const t = useTranslations('home.parameters');

  return (
    <section className="cv-auto py-24">
      <div className="container-grid">
        <motion.div
          className="max-w-[700px] mb-14"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4 leading-[1.1]">
            {t('title1')}{' '}
            <span className="text-gradient-accent">{t('title2')}</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {[
            {
              icon: Gear,
              label: t('actuation'),
              color: '#0ea5e9',
              items: ACTUATIONS.map((a) => ({
                label: a.name,
                sub: a.label,
                href: `/products/ball-valve/${a.slug}`,
              })),
            },
            {
              icon: Cube,
              label: t('material'),
              color: '#a855f7',
              items: MATERIALS.map((m) => ({
                label: m.short,
                sub: m.name,
                href: `/products/super-duplex-cryogenic-valve/${m.slug}`,
              })),
            },
            {
              icon: Wrench,
              label: t('pressure'),
              color: '#f59e0b',
              items: PRESSURES.slice(0, 6).map((p) => ({
                label: p.name,
                sub: `${p.bar} bar`,
                href: `/products/ball-valve/${p.slug}`,
              })),
            },
          ].map((group, gi) => (
            <motion.div
              key={group.label}
              className="flex flex-col gap-3 p-5 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)]"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: gi * 0.08 }}
            >
              <div className="flex items-center gap-2.5 mb-1">
                <group.icon size={18} style={{ color: group.color }} aria-hidden="true" />
                <span className="text-sm font-semibold text-[var(--text-primary)]">{group.label}</span>
              </div>
              {group.items.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-overlay)] transition-all group"
                >
                  <div>
                    <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {item.label}
                    </span>
                    <span className="block text-xs text-[var(--text-muted)]">{item.sub}</span>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </motion.div>
          ))}
        </div>

        <div>
          <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-4 font-medium">
            {t('popular')}
          </p>
          <div className="flex flex-wrap gap-2">
            {POPULAR_COMBOS.map((combo) => (
              <Link
                key={combo.href}
                href={combo.href}
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent)] hover:border-[var(--border-strong)] hover:bg-[rgba(14,165,233,0.06)] transition-all"
              >
                {combo.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
