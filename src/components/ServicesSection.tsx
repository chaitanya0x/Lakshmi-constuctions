import {
  Armchair,
  ArrowUpRight,
  Box,
  Building2,
  Calculator,
  DraftingCompass,
  FileSpreadsheet,
  HardHat,
  Layers,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { STUDIO_SERVICES, ServiceIconKey } from '../data/studioData';
import { buildServiceWhatsAppUrl } from '../utils/enquiry';
import { ArchitecturalImage, TechnicalBlueprintVisual } from './ArchitecturalVisuals';

const ICON_MAP: Record<ServiceIconKey, typeof DraftingCompass> = {
  'drafting-compass': DraftingCompass,
  box: Box,
  armchair: Armchair,
  'building-2': Building2,
  layers: Layers,
  'file-spreadsheet': FileSpreadsheet,
  'hard-hat': HardHat,
  calculator: Calculator,
};

export function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="scroll-mt-20 py-20 sm:py-28 bg-white dark:bg-[#141413] border-b border-[#E4DDD0] dark:border-[#2D2B27]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#9A6F3B] dark:text-[#C6985C] mb-3">
              ARCHITECTURAL &amp; ENGINEERING CAPABILITIES
            </p>
            <h2 className="font-display font-semibold text-[#181715] dark:text-[#F5F2EC] text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] tracking-tight text-balance">
              Our Professional Services
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-[#57524B] dark:text-[#ABA498] max-w-md leading-relaxed">
            Comprehensive architectural design and engineering solutions for your next project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {STUDIO_SERVICES.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon];
            const whatsappHref = buildServiceWhatsAppUrl(service.title);

            return (
              <motion.article
                key={service.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
                className="group flex flex-col rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2D2B27] bg-[#FAF8F4] dark:bg-[#1D1C1A] hover:border-[#9A6F3B]/60 dark:hover:border-[#C6985C]/60 transition-colors duration-200 shadow-[0_2px_16px_rgba(24,23,21,0.03)] hover:shadow-[0_12px_32px_rgba(24,23,21,0.08)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E4DDD0] dark:border-[#2D2B27]">
                  {service.image ? (
                    <ArchitecturalImage
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  ) : service.technicalKind ? (
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <TechnicalBlueprintVisual kind={service.technicalKind} />
                    </div>
                  ) : null}
                </div>

                <div className="flex-1 flex flex-col p-6">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#9A6F3B] dark:text-[#C6985C]">
                      SERVICE {service.number}
                    </span>
                    <span className="w-9 h-9 rounded-lg border border-[#E4DDD0] dark:border-[#2D2B27] bg-white dark:bg-[#141413] inline-flex items-center justify-center text-[#181715] dark:text-[#F5F2EC] group-hover:text-[#9A6F3B] dark:group-hover:text-[#C6985C] transition-colors">
                      <IconComponent className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display font-semibold text-xl sm:text-[22px] text-[#181715] dark:text-[#F5F2EC] leading-snug mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#57524B] dark:text-[#ABA498] flex-1 mb-6">
                    {service.description}
                  </p>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire now about ${service.title} on WhatsApp`}
                    className="inline-flex items-center justify-between gap-2 w-full px-4 py-2.5 text-[13px] font-semibold rounded-lg border border-[#181715]/20 dark:border-[#F5F2EC]/20 text-[#181715] dark:text-[#F5F2EC] hover:bg-[#181715] hover:text-[#FAF8F4] dark:hover:bg-[#C6985C] dark:hover:text-[#0D0D0C] hover:border-transparent transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A6F3B] dark:focus-visible:ring-[#C6985C]"
                  >
                    <span>Enquire Now</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
