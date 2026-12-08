import { useRef } from 'react';
import { ArrowDown, ArrowRight, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { DIRECT_WHATSAPP_URL } from '../utils/enquiry';
import { ArchitecturalImage } from './ArchitecturalVisuals';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '14%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] sm:min-h-screen flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-[#141413]"
    >
      {/* Full-bleed luxury architectural photograph with parallax reveal */}
      <motion.div
        style={{ y: imageY }}
        initial={prefersReducedMotion ? false : { scale: 1.06, opacity: 0.75 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <ArchitecturalImage
          src="/src/assets/images/hero_luxury_villa_1796701750691.jpg"
          alt="Modern luxury cantilevered residence with travertine walls, glass facade, and reflecting pool at golden hour"
          loading="eager"
          fallbackTitle="LAKSHMI Architects & Construction"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#0D0D0C]/90 via-[#0D0D0C]/50 to-[#0D0D0C]/30"
      />

      {/* Animated architectural hairline framing and floating geometric accents */}
      <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none">
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="origin-left absolute top-28 left-6 right-6 lg:left-12 lg:right-12 h-px bg-[#F5F2EC]/18"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -10, 0] }
          }
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-36 right-16 w-40 h-40 border border-[#C6985C]/30"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 8, 0] }
          }
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden lg:block absolute top-48 right-28 w-24 h-24 border border-[#F5F2EC]/20"
        />
      </div>

      <div className="relative z-20 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-px w-8 bg-[#C6985C]" aria-hidden="true" />
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.22em] text-[#E6D6BE]">
              ARCHITECTURE | DESIGN | CONSTRUCTION
            </p>
          </motion.div>

          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-semibold text-[#FAF8F4] text-[clamp(2.65rem,5.5vw,4.75rem)] leading-[1.04] tracking-tight text-balance mb-6"
          >
            Designing Spaces.
            <br />
            Building Dreams.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="text-base sm:text-lg text-[#E4DDD0] leading-relaxed max-w-2xl mb-9"
          >
            Turning architectural visions into thoughtfully designed spaces through creativity, precision, and professional expertise.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-lg bg-[#C6985C] text-[#0D0D0C] hover:bg-[#D8AE75] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6985C]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={DIRECT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-lg border border-[#F5F2EC]/45 bg-[#0D0D0C]/45 backdrop-blur-sm text-[#FAF8F4] hover:bg-[#FAF8F4] hover:text-[#181715] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F4]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Discuss Your Project</span>
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          aria-label="Scroll to About Us section"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="hidden md:inline-flex items-center gap-2.5 mt-12 text-xs tracking-[0.18em] text-[#E4DDD0]/80 hover:text-[#C6985C] transition-colors"
        >
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex"
          >
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </motion.span>
          <span>SCROLL TO EXPLORE</span>
        </motion.a>
      </div>
    </section>
  );
}
