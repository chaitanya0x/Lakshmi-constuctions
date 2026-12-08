import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studioData';

export function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#F2EDE4]/65 dark:bg-[#141413] border-b border-[#E4DDD0] dark:border-[#2D2B27]"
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
            WORKFLOW METHODOLOGY
          </p>
          <h2 className="font-display font-semibold text-[#181715] dark:text-[#F5F2EC] text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-tight text-balance">
            From Your Vision to Our Design.
          </h2>
        </motion.div>

        <div className="relative">
          {/* Desktop horizontal timeline rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-6 left-0 right-0 h-px bg-[#E4DDD0] dark:bg-[#2D2B27]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="relative flex flex-col"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="relative z-10 w-12 h-12 rounded-xl border border-[#9A6F3B]/50 dark:border-[#C6985C]/50 bg-[#FAF8F4] dark:bg-[#1D1C1A] inline-flex items-center justify-center font-mono-tech text-xs font-semibold text-[#9A6F3B] dark:text-[#C6985C]">
                    0{index + 1}
                  </div>
                  <span className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#57524B] dark:text-[#ABA498]">
                    {item.step}
                  </span>
                </div>

                <div className="p-6 rounded-2xl border border-[#E4DDD0] dark:border-[#2D2B27] bg-white dark:bg-[#1D1C1A] flex-1">
                  <h3 className="font-display font-semibold text-xl tracking-wide text-[#181715] dark:text-[#F5F2EC] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#57524B] dark:text-[#ABA498]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
