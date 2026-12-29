'use client';

import { useState, FormEvent } from 'react';
import { BaseType, ParsedAttribute, SITE_CONTACT } from '@/data/valves';
import {
  Envelope,
  DownloadSimple,
  FilePdf,
  WhatsappLogo,
} from '@phosphor-icons/react';

interface ComboSidebarProps {
  valve: BaseType;
  attrs: ParsedAttribute[];
}

export function ComboSidebar({ valve, attrs }: ComboSidebarProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', country: '' });

  const productTitle = `${attrs.map((a) => a.name).join(' ')} ${valve.name}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[100valves RFQ] ${productTitle}`);
    const body = encodeURIComponent(
      `Product: ${productTitle}\nName: ${form.name}\nEmail: ${form.email}\nPhone/WhatsApp: ${form.phone}\nCountry: ${form.country}\n`
    );
    window.location.href = `mailto:${SITE_CONTACT.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <aside className="space-y-6">
      <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] sticky top-[88px]">
        <h3 className="font-semibold text-[var(--text-primary)] mb-1">Quick RFQ</h3>
        <p className="text-xs text-[var(--text-muted)] mb-5">
          Get a datasheet and quote for {productTitle}
        </p>

        {submitted ? (
          <div className="text-center py-6">
            <p className="text-sm font-semibold text-[var(--text-primary)] mb-1">
              RFQ Prepared
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              Send directly to {SITE_CONTACT.email} or via WhatsApp {SITE_CONTACT.whatsappDisplay}.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <input
              type="text"
              placeholder="Full Name *"
              required
              minLength={2}
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <input
              type="email"
              placeholder="Work Email *"
              required
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <input
              type="tel"
              placeholder="Phone / WhatsApp"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <input
              type="text"
              placeholder="Country"
              value={form.country}
              onChange={(e) => setForm((p) => ({ ...p, country: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-base)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition-colors"
            />
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[var(--accent)] text-white text-sm font-semibold rounded-lg hover:bg-[#0284c7] transition-colors cursor-pointer"
            >
              Request Quote
            </button>
          </form>
        )}

        <div className="mt-5 pt-5 border-t border-[var(--border)] space-y-3">
          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="flex items-center gap-2.5 text-xs text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
          >
            <Envelope size={14} aria-hidden="true" />
            <span dir="ltr">{SITE_CONTACT.email}</span>
          </a>
          <a
            href={SITE_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <WhatsappLogo size={14} weight="fill" aria-hidden="true" />
            <span dir="ltr">{SITE_CONTACT.whatsappDisplay}</span>
          </a>
        </div>
      </div>

      <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg-surface)]">
        <h3 className="font-semibold text-[var(--text-primary)] text-sm mb-4">
          Technical Documentation Pack
        </h3>
        <div className="space-y-2">
          {[
            { label: `${valve.name} Datasheet`, type: 'On Request' },
            { label: 'Dimensional GA Drawing', type: 'CAD / PDF' },
            { label: 'EN 10204 3.1 MTC Sample', type: 'Traceability' },
            { label: 'API 598 / ISO 15848-1 ITP', type: 'Test Plan' },
          ].map((doc) => (
            <a
              key={doc.label}
              href={`mailto:${SITE_CONTACT.email}?subject=${encodeURIComponent(`Document Request: ${doc.label} (${productTitle})`)}`}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors group"
            >
              <div className="w-8 h-8 rounded-lg bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0">
                <FilePdf size={14} className="text-[var(--accent)]" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
                  {doc.label}
                </p>
                <p className="text-[10px] text-[var(--text-muted)]">{doc.type}</p>
              </div>
              <DownloadSimple size={14} className="flex-shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
