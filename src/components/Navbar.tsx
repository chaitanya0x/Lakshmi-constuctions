import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#FAF8F4]/92 dark:bg-[#0D0D0C]/92 backdrop-blur-md border-b border-[#E4DDD0] dark:border-[#2D2B27] shadow-[0_4px_24px_rgba(24,23,21,0.04)]'
          : 'bg-[#FAF8F4]/78 dark:bg-[#0D0D0C]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4 xl:gap-8">
        <a
          href="#home"
          onClick={handleNavClick}
          className="min-w-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C] rounded-md py-1"
          aria-label="LAKSHMI Architects & Construction Home"
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[13px] font-medium tracking-wide text-[#57524B] dark:text-[#ABA498] hover:text-[#181715] dark:hover:text-[#F5F2EC] transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C] rounded"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#9A6F3B] dark:bg-[#C6985C] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-pressed={theme === 'dark'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-white/80 dark:bg-[#1D1C1A]/80 text-[#181715] dark:text-[#F5F2EC] hover:border-[#9A6F3B] dark:hover:border-[#C6985C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#C6985C]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#181715]" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-semibold tracking-wide rounded-lg bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C] hover:bg-[#9A6F3B] dark:hover:bg-[#D8AE75] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
          >
            Get a Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-white/80 dark:bg-[#1D1C1A]/80 text-[#181715] dark:text-[#F5F2EC] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#0D0D0C] px-4 py-5 space-y-1 shadow-xl"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex items-center justify-between px-3 py-3 text-base font-medium text-[#181715] dark:text-[#F5F2EC] hover:bg-[#F2EDE4] dark:hover:bg-[#1D1C1A] rounded-lg transition-colors"
              >
                <span>{link.label}</span>
              </a>
            ))}
            <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#2D2B27]">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-lg bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C] hover:bg-[#9A6F3B] dark:hover:bg-[#D8AE75] transition-colors"
              >
                Get a Quote
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
