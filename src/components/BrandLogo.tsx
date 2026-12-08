interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 min-w-0 ${className}`}>
      <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg overflow-hidden border border-[#E4DDD0] dark:border-[#C6985C]/40 bg-[#F2EDE4] shrink-0 shadow-[0_1px_4px_rgba(24,23,21,0.06)]">
        <img
          src="/assets/aistudio/logooo_f5a3de7d.jpeg"
          alt="LAKSHMI Architects & Construction Logo"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[45%_85%] scale-[1.28]"
        />
      </span>
      <span className="font-display font-semibold text-[11px] min-[400px]:text-xs sm:text-[15px] xl:text-[17px] tracking-[0.02em] sm:tracking-[0.04em] text-[#181715] dark:text-[#F5F2EC] whitespace-nowrap truncate leading-none">
        LAKSHMI ARCHITECTS &amp; CONSTRUCTION
      </span>
    </span>
  );
}
