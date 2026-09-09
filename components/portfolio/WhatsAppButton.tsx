'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from './data';

/** Official WhatsApp glyph   lucide-react ships no brand icons. */
export const WhatsAppIcon: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 20, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 0 1 6.988 2.896 9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.548 4.142 1.588 5.945L.057 24l6.305-1.654a11.88 11.88 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.82 11.82 0 0 0 20.465 3.4" />
  </svg>
);

/** Builds a wa.me deep link with an optional prefilled message. */
export const buildWhatsAppUrl = (message?: string) => {
  const { whatsapp, whatsappMessage } = PORTFOLIO_DATA.personalInfo;
  const text = message ?? whatsappMessage;
  const base = `https://wa.me/${whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
};

interface WhatsAppLinkProps {
  message?: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

/** Plain anchor for inline use inside other sections. */
export const WhatsAppLink: React.FC<WhatsAppLinkProps> = ({
  message,
  className,
  children,
  ariaLabel = 'Chat on WhatsApp',
}) => (
  <a
    href={buildWhatsAppUrl(message)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={ariaLabel}
    className={className}
  >
    {children}
  </a>
);

/**
 * Floating WhatsApp bubble. Sits above BackToTopButton so the two never
 * overlap, and fades in after a short scroll so it doesn't cover the hero.
 */
export const WhatsAppFloatingButton: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible((window.scrollY || window.pageYOffset) > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Nudge the tooltip open once, a moment after the button appears.
  useEffect(() => {
    if (!visible) return;
    const openTimer = window.setTimeout(() => setShowLabel(true), 900);
    const closeTimer = window.setTimeout(() => setShowLabel(false), 5400);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(closeTimer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed right-5 bottom-20 z-40 flex items-center gap-2 md:right-8 md:bottom-24"
        >
          <AnimatePresence>
            {showLabel && (
              <motion.span
                initial={{ opacity: 0, x: 8, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.9 }}
                className="glass hidden whitespace-nowrap rounded-full border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--foreground)]/80 shadow-lg sm:block"
              >
                Message me on WhatsApp
              </motion.span>
            )}
          </AnimatePresence>

          <motion.a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            onMouseEnter={() => setShowLabel(true)}
            onMouseLeave={() => setShowLabel(false)}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.9 }}
            className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30"
          >
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
            <WhatsAppIcon size={24} className="relative" />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
