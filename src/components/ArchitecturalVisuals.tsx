import { useState } from 'react';
import { Building2 } from 'lucide-react';
import { TechnicalVisualKind } from '../data/studioData';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'Architectural Visual',
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 bg-gradient-to-br from-[#F2EDE4] to-[#E4DDD0] dark:from-[#1D1C1A] dark:to-[#141413] text-[#57524B] dark:text-[#ABA498]"
      >
        <Building2 className="w-8 h-8 text-[#9A6F3B] dark:text-[#C6985C]" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-center">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

interface TechnicalBlueprintVisualProps {
  kind: TechnicalVisualKind;
}

export function TechnicalBlueprintVisual({ kind }: TechnicalBlueprintVisualProps) {
  if (kind === 'cad-plan') {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center p-5 bg-[#F2EDE4] dark:bg-[#191816] relative overflow-hidden"
      >
        <svg viewBox="0 0 360 240" className="w-full h-full" fill="none">
          {/* Architectural grid */}
          <path
            d="M20 30H340M20 90H340M20 150H340M20 210H340M60 15V225M150 15V225M240 15V225M320 15V225"
            className="stroke-[#9A6F3B]/15 dark:stroke-[#C6985C]/15"
            strokeWidth="0.75"
            strokeDasharray="3 3"
          />
          {/* Outer perimeter walls */}
          <rect
            x="48"
            y="36"
            width="264"
            height="168"
            className="stroke-[#181715] dark:stroke-[#F5F2EC]"
            strokeWidth="2.4"
          />
          {/* Interior room partitions */}
          <path
            d="M168 36V132M168 132H312M48 144H168M240 132V204"
            className="stroke-[#181715] dark:stroke-[#F5F2EC]"
            strokeWidth="1.8"
          />
          {/* Door swing arcs */}
          <path
            d="M168 102C184 102 196 114 196 130"
            className="stroke-[#9A6F3B] dark:stroke-[#C6985C]"
            strokeWidth="1.2"
          />
          <path
            d="M168 130H196"
            className="stroke-[#9A6F3B] dark:stroke-[#C6985C]"
            strokeWidth="1.2"
          />
          <path
            d="M108 144C108 160 120 172 136 172"
            className="stroke-[#9A6F3B] dark:stroke-[#C6985C]"
            strokeWidth="1.2"
          />
          {/* Window glazing lines */}
          <path
            d="M84 36H132M210 36H276M312 66V108"
            className="stroke-[#9A6F3B] dark:stroke-[#C6985C]"
            strokeWidth="3.5"
          />
          {/* Dimension ticks */}
          <path
            d="M48 22H312M48 18V26M312 18V26"
            className="stroke-[#57524B] dark:stroke-[#ABA498]"
            strokeWidth="1"
          />
          <text
            x="180"
            y="18"
            textAnchor="middle"
            className="fill-[#57524B] dark:fill-[#ABA498] text-[9px] font-mono-tech"
          >
            12,000 MM
          </text>
          <text
            x="108"
            y="92"
            textAnchor="middle"
            className="fill-[#181715]/70 dark:fill-[#F5F2EC]/70 text-[9px] font-mono-tech"
          >
            LIVING
          </text>
          <text
            x="240"
            y="86"
            textAnchor="middle"
            className="fill-[#181715]/70 dark:fill-[#F5F2EC]/70 text-[9px] font-mono-tech"
          >
            DINING / COURT
          </text>
          <text
            x="108"
            y="178"
            textAnchor="middle"
            className="fill-[#181715]/70 dark:fill-[#F5F2EC]/70 text-[9px] font-mono-tech"
          >
            SUITE 01
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'bim-model') {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center p-5 bg-[#F2EDE4] dark:bg-[#191816] relative overflow-hidden"
      >
        <svg viewBox="0 0 360 240" className="w-full h-full" fill="none">
          {/* Isometric datum grid */}
          <path
            d="M40 165L180 220L320 165L180 110L40 165Z"
            className="stroke-[#9A6F3B]/35 dark:stroke-[#C6985C]/35 fill-[#FAF8F4]/50 dark:fill-[#141413]/50"
            strokeWidth="1"
          />
          {/* Lower structural massing */}
          <path
            d="M90 155L180 192L270 155V115L180 152L90 115V155Z"
            className="stroke-[#181715] dark:stroke-[#F5F2EC] fill-[#E4DDD0]/60 dark:fill-[#2D2B27]/60"
            strokeWidth="1.6"
          />
          <path
            d="M90 115L180 78L270 115L180 152L90 115Z"
            className="stroke-[#181715] dark:stroke-[#F5F2EC] fill-[#FAF8F4]/80 dark:fill-[#1D1C1A]/80"
            strokeWidth="1.6"
          />
          {/* Upper cantilevered BIM volume */}
          <path
            d="M115 92L195 58L285 95L205 129L115 92Z"
            className="stroke-[#9A6F3B] dark:stroke-[#C6985C] fill-[#9A6F3B]/15 dark:fill-[#C6985C]/15"
            strokeWidth="1.8"
          />
          <path
            d="M115 92V122L205 159V129"
            className="stroke-[#9A6F3B] dark:stroke-[#C6985C]"
            strokeWidth="1.8"
          />
          <path
            d="M285 95V125L205 159"
            className="stroke-[#9A6F3B] dark:stroke-[#C6985C]"
            strokeWidth="1.8"
          />
          {/* Level elevation markers */}
          <path
            d="M292 95H324M292 125H324M292 155H324"
            className="stroke-[#57524B] dark:stroke-[#ABA498]"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <text x="308" y="89" textAnchor="middle" className="fill-[#57524B] dark:fill-[#ABA498] text-[8px] font-mono-tech">
            +6.40M
          </text>
          <text x="308" y="149" textAnchor="middle" className="fill-[#57524B] dark:fill-[#ABA498] text-[8px] font-mono-tech">
            +0.45M
          </text>
        </svg>
      </div>
    );
  }

  if (kind === 'working-drawing') {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center p-5 bg-[#F2EDE4] dark:bg-[#191816] relative overflow-hidden"
      >
        <svg viewBox="0 0 360 240" className="w-full h-full" fill="none">
          {/* Structural section cut */}
          <path
            d="M36 186H324"
            className="stroke-[#181715] dark:stroke-[#F5F2EC]"
            strokeWidth="2"
          />
          {/* Footings and plinth */}
          <rect x="64" y="186" width="44" height="22" className="stroke-[#9A6F3B] dark:stroke-[#C6985C]" strokeWidth="1.5" />
          <rect x="252" y="186" width="44" height="22" className="stroke-[#9A6F3B] dark:stroke-[#C6985C]" strokeWidth="1.5" />
          {/* Columns */}
          <rect x="78" y="64" width="16" height="122" className="stroke-[#181715] dark:stroke-[#F5F2EC] fill-[#181715]/10 dark:fill-[#F5F2EC]/10" strokeWidth="1.5" />
          <rect x="266" y="64" width="16" height="122" className="stroke-[#181715] dark:stroke-[#F5F2EC] fill-[#181715]/10 dark:fill-[#F5F2EC]/10" strokeWidth="1.5" />
          {/* First floor slab + roof slab */}
          <rect x="52" y="118" width="256" height="12" className="stroke-[#181715] dark:stroke-[#F5F2EC] fill-[#9A6F3B]/20 dark:fill-[#C6985C]/20" strokeWidth="1.5" />
          <rect x="44" y="54" width="272" height="12" className="stroke-[#181715] dark:stroke-[#F5F2EC] fill-[#9A6F3B]/20 dark:fill-[#C6985C]/20" strokeWidth="1.5" />
          {/* Stair flight */}
          <path
            d="M140 186H156V172H172V158H188V144H204V130"
            className="stroke-[#9A6F3B] dark:stroke-[#C6985C]"
            strokeWidth="1.8"
          />
          {/* Grid bubbles */}
          <circle cx="86" cy="28" r="10" className="stroke-[#9A6F3B] dark:stroke-[#C6985C]" strokeWidth="1.2" />
          <text x="86" y="31" textAnchor="middle" className="fill-[#181715] dark:fill-[#F5F2EC] text-[9px] font-mono-tech">A</text>
          <circle cx="274" cy="28" r="10" className="stroke-[#9A6F3B] dark:stroke-[#C6985C]" strokeWidth="1.2" />
          <text x="274" y="31" textAnchor="middle" className="fill-[#181715] dark:fill-[#F5F2EC] text-[9px] font-mono-tech">B</text>
          <path d="M86 38V54M274 38V54" className="stroke-[#9A6F3B]/50 dark:stroke-[#C6985C]/50" strokeDasharray="2 2" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-full h-full flex items-center justify-center p-5 bg-[#F2EDE4] dark:bg-[#191816] relative overflow-hidden"
    >
      <svg viewBox="0 0 360 240" className="w-full h-full" fill="none">
        {/* Structured Quantity Estimation BOQ Matrix */}
        <rect
          x="36"
          y="32"
          width="288"
          height="176"
          rx="4"
          className="stroke-[#181715]/30 dark:stroke-[#F5F2EC]/25 fill-[#FAF8F4]/70 dark:fill-[#141413]/70"
          strokeWidth="1.2"
        />
        <path
          d="M36 68H324M36 104H324M36 140H324M36 176H324M188 32V208M256 32V208"
          className="stroke-[#9A6F3B]/25 dark:stroke-[#C6985C]/25"
          strokeWidth="1"
        />
        <text x="52" y="54" className="fill-[#9A6F3B] dark:fill-[#C6985C] text-[9px] font-mono-tech">
          MATERIAL SCHEDULE
        </text>
        <text x="202" y="54" className="fill-[#57524B] dark:fill-[#ABA498] text-[9px] font-mono-tech">
          UNIT
        </text>
        <text x="270" y="54" className="fill-[#57524B] dark:fill-[#ABA498] text-[9px] font-mono-tech">
          QTY
        </text>
        <text x="52" y="90" className="fill-[#181715] dark:fill-[#F5F2EC] text-[9px] font-mono-tech">
          RCC CONCRETE M25
        </text>
        <text x="202" y="90" className="fill-[#57524B] dark:fill-[#ABA498] text-[9px] font-mono-tech">
          M³
        </text>
        <rect x="270" y="81" width="38" height="10" rx="2" className="fill-[#9A6F3B]/35 dark:fill-[#C6985C]/40" />

        <text x="52" y="126" className="fill-[#181715] dark:fill-[#F5F2EC] text-[9px] font-mono-tech">
          REINFORCEMENT STEEL
        </text>
        <text x="202" y="126" className="fill-[#57524B] dark:fill-[#ABA498] text-[9px] font-mono-tech">
          MT
        </text>
        <rect x="270" y="117" width="30" height="10" rx="2" className="fill-[#9A6F3B]/35 dark:fill-[#C6985C]/40" />

        <text x="52" y="162" className="fill-[#181715] dark:fill-[#F5F2EC] text-[9px] font-mono-tech">
          MASONRY &amp; BLOCKWORK
        </text>
        <text x="202" y="162" className="fill-[#57524B] dark:fill-[#ABA498] text-[9px] font-mono-tech">
          SQ.M
        </text>
        <rect x="270" y="153" width="42" height="10" rx="2" className="fill-[#9A6F3B]/35 dark:fill-[#C6985C]/40" />

        <text x="52" y="196" className="fill-[#181715] dark:fill-[#F5F2EC] text-[9px] font-mono-tech">
          FINISHING &amp; PLASTER
        </text>
        <text x="202" y="196" className="fill-[#57524B] dark:fill-[#ABA498] text-[9px] font-mono-tech">
          SQ.M
        </text>
        <rect x="270" y="187" width="34" height="10" rx="2" className="fill-[#9A6F3B]/35 dark:fill-[#C6985C]/40" />
      </svg>
    </div>
  );
}
