import { Compass, Layers, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ArchitecturalImage } from './ArchitecturalVisuals';

const HIGHLIGHTS = [
  {
    title: 'Creative Architectural Solutions',
    detail: 'Balanced spatial layouts and visual compositions tailored to how each space will be lived in and experienced.',
    icon: Compass,
  },
  {
    title: 'Technical Design Precision',
    detail: 'Civil engineering discipline embedded directly into floor planning, BIM coordination, and construction drawings.',
    icon: Layers,
  },
  {
    title: 'Client-Focused Approach',
    detail: 'Clear communication from initial concept through final design deliverables and practical site consultation.',
    icon: Users,
  },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="scroll-mt-20 py-20 sm:py-28 bg-[#FAF8F4] dark:bg-[#0D0D0C] border-b border-[#E4DDD0] dark:border-[#2D2B27]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Studio workspace visual column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2D2B27] aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px]">
              <ArchitecturalImage
                src="/src/assets/images/about_architect_studio_1796701752851.jpg"
                alt="Architectural drafting workspace with rolled floor plans, brass scale ruler, and physical architectural model"
                fallbackTitle="LAKSHMI Studio Workspace"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Editorial narrative & highlights */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] text-[#9A6F3B] dark:text-[#C6985C] mb-3">
                ABOUT THE STUDIO
              </p>
              <h2 className="font-display font-semibold text-[#181715] dark:text-[#F5F2EC] text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-tight text-balance mb-6">
                Architecture That Inspires. Design That Lasts.
              </h2>

              <div className="pb-6 mb-6 border-b border-[#E4DDD0] dark:border-[#2D2B27]">
                <p className="text-base font-semibold tracking-wide text-[#181715] dark:text-[#F5F2EC]">
                  S. TARAK
                </p>
                <p className="text-sm text-[#57524B] dark:text-[#ABA498] mt-1">
                  Civil Engineer | Freelance Architectural Designer
                </p>
                <p className="text-sm font-medium text-[#9A6F3B] dark:text-[#C6985C] mt-0.5">
                  Owner – LAKSHMI Architects &amp; Construction
                </p>
              </div>

              <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#57524B] dark:text-[#ABA498]">
                <p>
                  LAKSHMI Architects &amp; Construction is focused on delivering creative architectural design solutions that combine functionality, aesthetics, and practical engineering knowledge.
                </p>
                <p>
                  Led by S. Tarak, a civil engineer and freelance designer, the company works on architectural planning, 3D visualization, interior concepts, exterior elevations, BIM modeling, and construction-related consultation.
                </p>
                <p className="font-medium text-[#181715] dark:text-[#F5F2EC]">
                  Our approach is simple: understand the client&apos;s vision, design with purpose, and deliver thoughtful solutions.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-9 pt-8 border-t border-[#E4DDD0] dark:border-[#2D2B27]">
              {HIGHLIGHTS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div key={item.title} className="space-y-2.5">
                    <div className="w-9 h-9 rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-white dark:bg-[#1D1C1A] inline-flex items-center justify-center text-[#9A6F3B] dark:text-[#C6985C]">
                      <IconComponent className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-sm font-semibold text-[#181715] dark:text-[#F5F2EC] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#57524B] dark:text-[#ABA498]">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
