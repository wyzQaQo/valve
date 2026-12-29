'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';
import { ENGINEERING_METRICS, ENGINEERING_STANDARDS } from '@/data/valves';
import { CheckCircle } from '@phosphor-icons/react';

export function StatsSection() {
  const reduce = useReducedMotion();
  const t = useTranslations('home.stats');

  return (
    <section className="cv-auto py-24 relative overflow-hidden">
      <div
        className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(14,165,233,0.06) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="container-grid relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {ENGINEERING_METRICS.map((metric, i) => (
            <motion.div
              key={metric.labelKey}
              className="relative flex flex-col p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-surface)]"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.06 }}
            >
              <div className="absolute top-0 inset-x-6 h-px bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent" />
              <div className="text-3xl lg:text-5xl font-bold text-gradient-accent font-mono mb-2 tabular-nums" dir="ltr">
                {'prefix' in metric ? metric.prefix : ''}
                {metric.value.toLocaleString('en-US')}
                {metric.suffix}
              </div>
              <p className="text-[var(--text-secondary)] text-sm font-medium">
                {t(`metrics.${metric.labelKey}`)}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-6 leading-[1.1]">
              {t('title1')}{' '}
              <span className="text-gradient-accent">{t('title2')}</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-8">
              {t('subtitle')}
            </p>
            <div className="flex flex-col gap-3">
              {[t('check1'), t('check2'), t('check3'), t('check4')].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle size={18} weight="fill" className="text-[var(--accent)] flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[var(--text-secondary)] text-sm leading-relaxed">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            {ENGINEERING_STANDARDS.map((std) => (
              <div
                key={std.name}
                className="flex flex-col p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-raised)] hover:border-[var(--border-strong)] transition-colors"
              >
                <span className="text-[var(--accent)] font-bold font-mono text-sm mb-1" dir="ltr">
                  {std.name}
                </span>
                <span className="text-[var(--text-secondary)] text-xs leading-relaxed">
                  {std.desc}
                </span>
                <span className="text-[var(--text-muted)] text-xs mt-2 font-mono" dir="ltr">
                  {std.code}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
