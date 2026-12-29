'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';
import { PaperPlaneRight, WhatsappLogo, Envelope } from '@phosphor-icons/react';
import { SITE_CONTACT } from '@/data/valves';

export function RFQSection() {
  const reduce = useReducedMotion();
  const t = useTranslations('home.rfq');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[100valves Technical RFQ] ${form.company || form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone/WhatsApp: ${form.phone}\nCountry: ${form.country}\n\nSpecification:\n${form.message}\n`
    );
    window.location.href = `mailto:${SITE_CONTACT.email}?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  return (
    <section className="cv-auto py-24 bg-[var(--bg-surface)]" id="rfq">
      <div className="container-grid">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] mb-5 leading-[1.1]">
              {t('title1')}{' '}
              <span className="text-gradient-accent">{t('title2')}</span>
            </h2>
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-8">
              {t('subtitle')}
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {[
                { title: t('feature1Title'), desc: t('feature1Desc') },
                { title: t('feature2Title'), desc: t('feature2Desc') },
                { title: t('feature3Title'), desc: t('feature3Desc') },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-raised)]"
                >
                  <div className="w-1.5 flex-shrink-0 rounded-full bg-[var(--accent)] self-stretch" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] text-sm mb-0.5">
                      {item.title}
                    </p>
                    <p className="text-[var(--text-secondary)] text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`${SITE_CONTACT.whatsappUrl}?text=${encodeURIComponent('Hello 100valves, I would like to request a valve quotation.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 w-fit px-5 py-3 bg-[#25D366] text-white font-semibold text-sm rounded-xl hover:bg-[#1da851] transition-colors"
              >
                <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                <span dir="ltr">{t('whatsapp')}</span>
              </a>
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="flex items-center gap-2.5 w-fit px-5 py-3 border border-[var(--border-strong)] bg-[var(--bg-raised)] text-[var(--text-primary)] font-semibold text-sm rounded-xl hover:border-[var(--accent)] transition-colors"
              >
                <Envelope size={18} className="text-[var(--accent)]" aria-hidden="true" />
                <span dir="ltr">{SITE_CONTACT.email}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center gap-4 py-16 px-6 rounded-2xl border border-[var(--accent)] bg-[rgba(14,165,233,0.06)] text-center">
                <div className="w-16 h-16 rounded-full bg-[var(--accent)] flex items-center justify-center">
                  <PaperPlaneRight size={28} weight="bold" className="text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('success')}</h3>
                <p className="text-[var(--text-secondary)] text-sm max-w-[340px]">
                  {t('successMsg')}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-2 px-4 py-2 text-xs rounded-lg border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-white/5"
                >
                  {t('sendButton')}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-raised)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-name" className="text-xs font-medium text-[var(--text-secondary)]">
                      {t('nameLabel')} <span className="text-[var(--danger)]">*</span>
                    </label>
                    <input
                      id="rfq-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      placeholder={t('namePlaceholder')}
                      value={form.name}
                      onChange={handleChange}
                      className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-company" className="text-xs font-medium text-[var(--text-secondary)]">
                      {t('companyLabel')} <span className="text-[var(--danger)]">*</span>
                    </label>
                    <input
                      id="rfq-company"
                      name="company"
                      type="text"
                      required
                      minLength={2}
                      placeholder={t('companyPlaceholder')}
                      value={form.company}
                      onChange={handleChange}
                      className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-email" className="text-xs font-medium text-[var(--text-secondary)]">
                      {t('emailLabel')} <span className="text-[var(--danger)]">*</span>
                    </label>
                    <input
                      id="rfq-email"
                      name="email"
                      type="email"
                      required
                      placeholder={t('emailPlaceholder')}
                      value={form.email}
                      onChange={handleChange}
                      className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-phone" className="text-xs font-medium text-[var(--text-secondary)]">
                      {t('phoneLabel')} <span className="text-[var(--danger)]">*</span>
                    </label>
                    <input
                      id="rfq-phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder={t('phonePlaceholder')}
                      value={form.phone}
                      onChange={handleChange}
                      className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rfq-country" className="text-xs font-medium text-[var(--text-secondary)]">
                    {t('countryLabel')} <span className="text-[var(--danger)]">*</span>
                  </label>
                  <input
                    id="rfq-country"
                    name="country"
                    type="text"
                    required
                    placeholder={t('countryPlaceholder')}
                    value={form.country}
                    onChange={handleChange}
                    className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rfq-message" className="text-xs font-medium text-[var(--text-secondary)]">
                    {t('messageLabel')} <span className="text-[var(--danger)]">*</span>
                  </label>
                  <textarea
                    id="rfq-message"
                    name="message"
                    rows={4}
                    required
                    minLength={8}
                    placeholder={t('messagePlaceholder')}
                    value={form.message}
                    onChange={handleChange}
                    className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>

                <p className="form-invalid-hint hidden text-xs text-red-400">
                  {t('invalidHint')}
                </p>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-[#0284c7] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <PaperPlaneRight size={18} weight="bold" aria-hidden="true" />
                  {t('sendButton')}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
