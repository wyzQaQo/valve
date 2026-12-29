'use client';

import { useReducedMotion, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import dynamic from 'next/dynamic';
import { ArrowRight, ChartBar, Certificate } from '@phosphor-icons/react';

const Particles = dynamic(() => import('@/components/react-bits/Particles'), { ssr: false });

export function HeroSection() {
  const reduce = useReducedMotion();
  const t = useTranslations('home.hero');
  const tc = useTranslations('common');

  return (
    <section
      className="relative min-h-[88dvh] flex items-center overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(14,165,233,0.14) 0%, transparent 60%)' }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Particles
          particleCount={140}
          particleSpread={12}
          speed={0.05}
          particleColors={['#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd', '#f0f6ff']}
          alphaParticles
          particleBaseSize={70}
          sizeRandomness={1.2}
          disableRotation={false}
        />
      </div>

      <div className="absolute inset-0 grid-lines opacity-30" aria-hidden="true" />

      <div className="container-grid relative z-10 pt-[88px] pb-16">
        <div className="max-w-[780px]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="badge-industrial mb-6 inline-flex" dir="ltr">
              <Certificate size={13} weight="fill" aria-hidden="true" />
              {t('badge')}
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6 text-[var(--text-primary)]"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            {t('title1')}{' '}
            <span className="text-gradient-accent">{t('title2')}</span>
          </motion.h1>

          <motion.p
            className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8 max-w-[600px]"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
          >
            {t('subtitle')}
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
          >
            <Link
              href="/products/super-duplex-cryogenic-valve"
              className="flex items-center gap-2 px-6 py-3.5 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[#0284c7] active:scale-[0.98] transition-all shadow-lg shadow-[var(--accent-glow)]"
            >
              {tc('requestQuote')} <ArrowRight size={18} weight="bold" aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="flex items-center gap-2 px-6 py-3.5 bg-white/5 text-[var(--text-primary)] font-semibold rounded-xl border border-[var(--border-strong)] hover:bg-white/10 active:scale-[0.98] transition-all"
            >
              {tc('browseProducts')}
            </Link>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-6"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            {[t('trust1'), t('trust2'), t('trust3')].map((text) => (
              <div key={text} className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
                <ChartBar size={15} className="text-[var(--accent)]" aria-hidden="true" />
                <span>{text}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <div
        className="absolute bottom-0 inset-x-0 h-28 pointer-events-none"
        style={{ background: 'linear-gradient(to top, var(--bg-base), transparent)' }}
        aria-hidden="true"
      />
    </section>
  );
}
