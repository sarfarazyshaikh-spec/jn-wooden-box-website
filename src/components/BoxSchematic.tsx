import type { SchematicVariant } from '../data/products';

interface BoxSchematicProps {
  variant: SchematicVariant;
  className?: string;
}

/**
 * Clean isometric SVG construction diagrams illustrating standard wooden box geometry.
 * Designed as subtle technical references matching the brand's forest-green and gold palette.
 */
export function BoxSchematic({ variant, className = '' }: BoxSchematicProps) {
  const commonProps = {
    viewBox: '0 0 240 160',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: `w-full h-auto ${className}`,
    role: 'img' as const,
  };

  switch (variant) {
    case 'pallet-base':
      return (
        <svg {...commonProps} aria-label="Four-way wooden pallet construction diagram">
          <path d="M35 88L120 48L205 88L120 128L35 88Z" stroke="#C4A05A" strokeWidth="1.75" />
          <path d="M52 80L137 120" stroke="#9C7348" strokeWidth="1.2" />
          <path d="M74 70L159 110" stroke="#9C7348" strokeWidth="1.2" />
          <path d="M96 59L181 99" stroke="#9C7348" strokeWidth="1.2" />
          <path d="M35 88V104L120 144V128" stroke="#C4A05A" strokeWidth="1.75" />
          <path d="M205 88V104L120 144" stroke="#C4A05A" strokeWidth="1.75" />
          <rect x="64" y="106" width="16" height="10" fill="#264F3F" stroke="#C4A05A" strokeWidth="1" />
          <rect x="160" y="106" width="16" height="10" fill="#264F3F" stroke="#C4A05A" strokeWidth="1" />
        </svg>
      );

    case 'open-crate':
    case 'heavy-reinforced':
      return (
        <svg {...commonProps} aria-label="Braced wooden crate construction diagram">
          <path d="M50 56L120 26L190 56V116L120 146L50 116V56Z" stroke="#C4A05A" strokeWidth="1.75" />
          <path d="M50 56L120 86L190 56" stroke="#C4A05A" strokeWidth="1.5" />
          <line x1="120" y1="86" x2="120" y2="146" stroke="#C4A05A" strokeWidth="1.5" />
          <line x1="50" y1="56" x2="120" y2="146" stroke="#9C7348" strokeWidth="1.2" />
          <line x1="120" y1="86" x2="50" y2="116" stroke="#9C7348" strokeWidth="1.2" />
          <line x1="120" y1="86" x2="190" y2="116" stroke="#9C7348" strokeWidth="1.2" />
          <line x1="190" y1="56" x2="120" y2="146" stroke="#9C7348" strokeWidth="1.2" />
          <path d="M50 76L120 106L190 76" stroke="#DEDBD4" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M50 96L120 126L190 96" stroke="#DEDBD4" strokeOpacity="0.45" strokeWidth="1" />
        </svg>
      );

    case 'machinery-skid':
      return (
        <svg {...commonProps} aria-label="Machinery skid base packing diagram">
          <path d="M36 96L120 60L204 96L120 132L36 96Z" stroke="#C4A05A" strokeWidth="1.75" />
          <path d="M36 96V110L120 146V132" stroke="#C4A05A" strokeWidth="1.75" />
          <path d="M204 96V110L120 146" stroke="#C4A05A" strokeWidth="1.75" />
          <rect x="86" y="42" width="68" height="44" stroke="#EFE9E0" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="74" y1="90" x2="166" y2="90" stroke="#9C7348" strokeWidth="2" />
          <line x1="92" y1="86" x2="92" y2="104" stroke="#C4A05A" strokeWidth="1.5" />
          <line x1="148" y1="86" x2="148" y2="104" stroke="#C4A05A" strokeWidth="1.5" />
          <path d="M50 54L120 24L190 54" stroke="#DEDBD4" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      );

    default:
      return (
        <svg {...commonProps} aria-label="Enclosed industrial wooden packing box diagram">
          <path d="M52 54L120 24L188 54V116L120 146L52 116V54Z" fill="#1B3B2F" fillOpacity="0.55" stroke="#C4A05A" strokeWidth="1.75" />
          <path d="M52 54L120 84L188 54" stroke="#C4A05A" strokeWidth="1.5" />
          <line x1="120" y1="84" x2="120" y2="146" stroke="#C4A05A" strokeWidth="1.5" />
          <path d="M52 66L120 96L188 66" stroke="#9C7348" strokeWidth="1" />
          <path d="M52 104L120 134L188 104" stroke="#9C7348" strokeWidth="1" />
          <line x1="86" y1="69" x2="86" y2="131" stroke="#9C7348" strokeWidth="1" />
          <line x1="154" y1="69" x2="154" y2="131" stroke="#9C7348" strokeWidth="1" />
          <path d="M52 116V124L120 154L188 124V116" stroke="#DEDBD4" strokeOpacity="0.5" strokeWidth="1.2" />
        </svg>
      );
  }
}
