import { useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_INFO } from '../data/studioData';
import { DIRECT_WHATSAPP_URL } from '../utils/enquiry';
import { ArchitecturalImage } from './ArchitecturalVisuals';

export function FounderBlogSection() {
  const prefersReducedMotion = useReducedMotion();
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="founder-note"
      aria-labelledby="founder-blog-heading"
      className="scroll-mt-20 py-16 sm:py-22 bg-[#F2EDE4]/60 dark:bg-[#191816] border-b border-[#E4DDD0] dark:border-[#2D2B27]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-2xl border border-[#E4DDD0] dark:border-[#2D2B27] bg-white dark:bg-[#1D1C1A] p-6 sm:p-10"
        >
          {/* Compact Owner Image Box fitted cleanly to the top-left corner */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-8">
            <div className="shrink-0 w-28 sm:w-36">
              <div className="rounded-xl overflow-hidden border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#141413] aspect-[4/5]">
                <ArchitecturalImage
                  src="/assets/aistudio/tarak_bro_900c4465.jpeg"
                  alt="S. Tarak, Owner of LAKSHMI Architects & Construction"
                  fallbackTitle="S. Tarak"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="mt-2.5">
                <p className="font-display font-semibold text-base text-[#181715] dark:text-[#F5F2EC] leading-tight">
                  {STUDIO_INFO.ownerUpper}
                </p>
                <p className="text-[11px] text-[#9A6F3B] dark:text-[#C6985C] font-medium mt-0.5">
                  Founder &amp; Owner
                </p>
              </div>
            </div>

            {/* Editorial Blog / Founder's Perspective */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] text-[#9A6F3B] dark:text-[#C6985C] mb-2.5">
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>FOUNDER&apos;S JOURNAL</span>
              </div>

              <h2
                id="founder-blog-heading"
                className="font-display font-semibold text-[#181715] dark:text-[#F5F2EC] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-tight text-balance mb-3.5"
              >
                Where Civil Engineering Meets Thoughtful Architectural Design
              </h2>

              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#57524B] dark:text-[#ABA498] pb-5 mb-5 border-b border-[#E4DDD0] dark:border-[#2D2B27]">
                <span className="font-semibold text-[#181715] dark:text-[#F5F2EC]">
                  By {STUDIO_INFO.owner}
                </span>
                <span aria-hidden="true">·</span>
                <span>{STUDIO_INFO.profession}</span>
                <span aria-hidden="true">·</span>
                <span>{STUDIO_INFO.companyDisplayName}</span>
              </div>

              <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#57524B] dark:text-[#ABA498]">
                <p>
                  Every enduring structure begins long before concrete is poured—it begins with listening carefully to how people want to live, work, and feel inside a space. As a civil engineer and architectural designer, my goal at LAKSHMI Architects &amp; Construction is to bridge visual imagination with buildable structural reality.
                </p>
                <p>
                  A well-considered AutoCAD floor plan respects daylight, cross-ventilation, circulation, and structural grid discipline simultaneously. Pairing those drawings with realistic 3D architectural renders and coordinated Revit BIM models allows clients to walk through proportions, materials, and exterior elevations with complete clarity before execution begins.
                </p>
                {expanded && (
                  <p className="text-[#181715] dark:text-[#F5F2EC]">
                    Whether planning a private residence, refining an interior layout, or reviewing quantity estimates and working drawings prior to construction, thoughtful preparation removes guesswork and protects your vision at every stage of building.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 mt-7 pt-6 border-t border-[#E4DDD0] dark:border-[#2D2B27]">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold rounded-lg border border-[#181715]/20 dark:border-[#F5F2EC]/25 text-[#181715] dark:text-[#F5F2EC] hover:bg-[#FAF8F4] dark:hover:bg-[#141413] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
                >
                  <span>{expanded ? 'Show Less' : 'Read Full Note'}</span>
                  {expanded ? (
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <a
                  href={DIRECT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold rounded-lg bg-[#181715] dark:bg-[#C6985C] text-[#FAF8F4] dark:text-[#0D0D0C] hover:bg-[#9A6F3B] dark:hover:bg-[#D8AE75] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
                >
                  <span>Connect with {STUDIO_INFO.owner}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
