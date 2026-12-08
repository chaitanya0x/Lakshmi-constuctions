import { Compass, Handshake, Ruler, ScanEye } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WHY_CHOOSE_US, WhyChooseUsItem } from '../data/studioData';

const ICON_MAP: Record<WhyChooseUsItem['icon'], typeof Compass> = {
  compass: Compass,
  ruler: Ruler,
  'scan-eye': ScanEye,
  handshake: Handshake,
};

export function WhyChooseUsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      className="scroll-mt-20 py-20 sm:py-28 bg-white dark:bg-[#141413] border-b border-[#E4DDD0] dark:border-[#2D2B27]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#9A6F3B] dark:text-[#C6985C] mb-3">
            PRACTICE PRINCIPLES
          </p>
          <h2 className="font-display font-semibold text-[#181715] dark:text-[#F5F2EC] text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-tight text-balance">
            Why Work With LAKSHMI Architects &amp; Construction?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((feature, index) => {
            const IconComponent = ICON_MAP[feature.icon];
            return (
              <motion.div
                key={feature.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="p-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#1D1C1A] flex flex-col justify-between gap-6 hover:border-[#9A6F3B]/60 dark:hover:border-[#C6985C]/60 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#9A6F3B] dark:text-[#C6985C]">
                    {feature.number}
                  </span>
                  <div className="w-10 h-10 rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-white dark:bg-[#141413] inline-flex items-center justify-center text-[#9A6F3B] dark:text-[#C6985C]">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-semibold text-2xl text-[#181715] dark:text-[#F5F2EC] leading-snug mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57524B] dark:text-[#ABA498]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
