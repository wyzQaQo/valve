'use client';

import { motion, useReducedMotion } from 'motion/react';
import { WhatsappLogo } from '@phosphor-icons/react';
import { SITE_CONTACT } from '@/data/valves';

interface WhatsAppButtonProps {
  phone?: string;
  message?: string;
}

export function WhatsAppButton({
  phone = SITE_CONTACT.whatsappDisplay,
  message = 'Hello 100valves, I would like to request a quote for industrial valves.',
}: WhatsAppButtonProps) {
  const reduce = useReducedMotion();
  const digits = phone.replace(/\D/g, '') || SITE_CONTACT.whatsappDigits;
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 end-6 z-[300] flex flex-col items-end gap-2">
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${SITE_CONTACT.whatsappDisplay}`}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-lg shadow-[#25D366]/30 hover:bg-[#1da851] transition-colors duration-200"
        whileHover={reduce ? undefined : { scale: 1.08 }}
        whileTap={reduce ? undefined : { scale: 0.96 }}
      >
        <WhatsappLogo size={28} weight="fill" className="text-white" aria-hidden="true" />
      </motion.a>
    </div>
  );
}
