'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { BASE_TYPES } from '@/data/valves';

export function ProductCategoriesSection() {
  const reduce = useReducedMotion();
  const t = useTranslations('home.categories');
  const tc = useTranslations('common');
  const displayed = BASE_TYPES.slice(0, 8);

  return (
    <section className="cv-auto py-24">
      <div className="container-grid">
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-4">
            {t('title1')}{' '}
            <span className="text-gradient-accent">{t('title2')}</span>
          </h2>
          <p className="text-[var(--text-secondary)] text-lg max-w-[600px]">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {displayed.map((valve, i) => (
            <motion.div
              key={valve.slug}
              className="card-cq"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
            >
              <Link
                href={`/products/${valve.slug}`}
                className="group flex flex-col h-full rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)] transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-base)]">
                  <img
                    src={valve.image}
                    alt={valve.alt}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span
                    className="absolute top-2.5 start-2.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-black/75 text-[var(--accent)] border border-[var(--border)]"
                    dir="ltr"
                  >
                    {valve.code}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-4">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors text-base">
                      {valve.name}
                    </h3>
                    <ArrowUpRight
                      size={16}
                      className="text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed line-clamp-2 flex-1">
                    {valve.desc}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                    <span className="text-[var(--accent)]">{valve.count}+ {tc('skuCount')}</span>
                    <span>ASME / API</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/products"
            className="flex items-center gap-2 px-6 py-3 bg-white/5 text-[var(--text-primary)] font-medium rounded-xl border border-[var(--border-strong)] hover:bg-white/10 transition-all"
          >
            {tc('viewAllValves')} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
