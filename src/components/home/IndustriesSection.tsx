'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from '@phosphor-icons/react';
import { INDUSTRIES } from '@/data/valves';

export function IndustriesSection() {
  const reduce = useReducedMotion();
  const t = useTranslations('home.industries');

  return (
    <section className="cv-auto py-24 bg-[var(--bg-surface)]">
      <div className="container-grid">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end mb-14">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-[1.1]">
              {t('title1')}{' '}
              <span className="text-gradient-accent">{t('title2')}</span>
            </h2>
          </motion.div>
          <motion.p
            className="text-[var(--text-secondary)] text-lg leading-relaxed"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            {t('subtitle')}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.slug}
              className="card-cq"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: i * 0.05 }}
            >
              <Link
                href={`/industries/${industry.slug}`}
                className="group relative flex flex-col h-[280px] rounded-2xl overflow-hidden border border-[var(--border)] hover:border-[var(--border-strong)] transition-all duration-300"
              >
                <div className="absolute inset-0">
                  <img
                    src={industry.img}
                    alt={industry.alt}
                    width={800}
                    height={560}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, rgba(4,13,26,0.92) 0%, ${industry.color}99 45%, rgba(4,13,26,0.25) 100%)`,
                    }}
                  />
                </div>

                <div className="relative z-10 flex flex-col justify-end h-full p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-white leading-tight">{industry.name}</h3>
                    <ArrowUpRight
                      size={20}
                      className="text-white opacity-70 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-white/85 text-sm leading-snug mb-3 line-clamp-2">
                    {industry.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {industry.specs.slice(0, 3).map((spec) => (
                      <span
                        key={spec}
                        className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-md bg-black/45 text-white border border-white/15 backdrop-blur-sm"
                        dir="ltr"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
