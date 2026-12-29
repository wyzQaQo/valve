'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { Envelope, WhatsappLogo, X } from '@phosphor-icons/react';
import { SITE_CONTACT } from '@/data/valves';

export function QuickInquiryPopover() {
  const t = useTranslations('popover');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [spec, setSpec] = useState('');
  const popoverId = 'valve-quick-inquiry-popover';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[100valves RFQ] ${name.trim() || 'Engineering Inquiry'}`
    );
    const body = encodeURIComponent(
      `Name / Company: ${name.trim()}\nWork Email: ${email.trim()}\n\nValve Specification:\n${spec.trim()}\n`
    );
    window.location.href = `mailto:${SITE_CONTACT.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <div className="fixed bottom-6 end-6 z-[300] flex items-center gap-2.5">
        <a
          href={`${SITE_CONTACT.whatsappUrl}?text=${encodeURIComponent('Hello 100valves, I would like a valve datasheet and quotation.')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${SITE_CONTACT.whatsappDisplay}`}
          className="flex items-center gap-2 h-12 px-4 rounded-full bg-[#25D366] text-white text-xs font-semibold shadow-lg shadow-[#25D366]/30 hover:bg-[#1da851] transition-colors"
        >
          <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <button
          type="button"
          {...({ popovertarget: popoverId } as Record<string, string>)}
          className="flex items-center gap-2 h-12 px-4 rounded-full bg-[var(--accent)] text-white text-xs font-semibold shadow-lg shadow-[var(--accent-glow)] hover:bg-[#0284c7] transition-colors cursor-pointer"
        >
          <Envelope size={18} weight="bold" aria-hidden="true" />
          <span>{t('triggerLabel')}</span>
        </button>
      </div>

      <div
        id={popoverId}
        {...({ popover: 'auto' } as Record<string, string>)}
        className="quick-inquiry-popover p-5"
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h2 className="text-sm font-bold text-[var(--text-primary)]">{t('title')}</h2>
            <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
          <button
            type="button"
            {...({
              popovertarget: popoverId,
              popovertargetaction: 'hide',
            } as Record<string, string>)}
            aria-label={t('closeLabel')}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2 mb-4">
          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-raised)] text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
          >
            <Envelope size={15} className="text-[var(--accent)] shrink-0" aria-hidden="true" />
            <span dir="ltr">{SITE_CONTACT.email}</span>
          </a>
          <a
            href={`${SITE_CONTACT.whatsappUrl}?text=${encodeURIComponent('Hello 100valves, I need an industrial valve quote.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-300 hover:border-emerald-400/60 transition-colors"
          >
            <WhatsappLogo size={15} weight="fill" className="text-[#25D366] shrink-0" aria-hidden="true" />
            <span dir="ltr">{SITE_CONTACT.whatsappDisplay}</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 border-t border-[var(--border)] pt-3">
          <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {t('formHeading')}
          </p>
          <div>
            <label htmlFor="vqi-name" className="block text-xs text-[var(--text-secondary)] mb-1">
              {t('nameLabel')}
            </label>
            <input
              id="vqi-name"
              type="text"
              required
              minLength={2}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('namePlaceholder')}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label htmlFor="vqi-email" className="block text-xs text-[var(--text-secondary)] mb-1">
              {t('emailLabel')}
            </label>
            <input
              id="vqi-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label htmlFor="vqi-spec" className="block text-xs text-[var(--text-secondary)] mb-1">
              {t('specLabel')}
            </label>
            <textarea
              id="vqi-spec"
              required
              minLength={8}
              value={spec}
              onChange={(e) => setSpec(e.target.value)}
              placeholder={t('specPlaceholder')}
              className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
          <p className="form-invalid-hint hidden text-[11px] text-red-400">
            {t('invalidHint')}
          </p>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-[var(--accent)] text-white text-xs font-semibold hover:bg-[#0284c7] transition-colors cursor-pointer"
          >
            {t('submitLabel')}
          </button>
          <p className="text-[11px] text-[var(--text-muted)]">{t('readyNote')}</p>
        </form>
      </div>
    </>
  );
}
