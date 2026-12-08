import { motion, useReducedMotion } from 'motion/react';
import { DIRECT_WHATSAPP_URL } from '../utils/enquiry';

export function FloatingWhatsApp() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={DIRECT_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with LAKSHMI Architects & Construction"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
      animate={
        prefersReducedMotion
          ? { opacity: 1, scale: 1 }
          : { opacity: 1, scale: 1, y: [0, -5, 0] }
      }
      transition={{
        opacity: { duration: 0.4, delay: 0.6 },
        scale: { duration: 0.4, delay: 0.6 },
        y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 h-13 px-3.5 sm:px-4 rounded-full bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C] border border-[#C6985C]/40 dark:border-[#FAF8F4]/20 shadow-[0_8px_28px_rgba(0,0,0,0.22)] hover:bg-[#25D366] hover:text-white dark:hover:bg-[#25D366] dark:hover:text-white hover:border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.531.078-1.203.109-1.953-.125-.453-.141-1.047-.344-1.797-.672-3.156-1.359-5.219-4.547-5.375-4.766-.156-.219-1.281-1.703-1.281-3.25s.813-2.313 1.094-2.625c.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.266.641.891 2.188.969 2.344.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.938 1.016-1.25.219-.313.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        WhatsApp
      </span>
    </motion.a>
  );
}
