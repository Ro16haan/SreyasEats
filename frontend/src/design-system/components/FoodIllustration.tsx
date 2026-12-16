import type { JSX } from "react";
import type { FoodIllustrationKind } from "../../types/menu";
import { cx } from "../../lib/cx";

/**
 * Illustrated DEMO placeholders for food cards. They are drawings, not photos,
 * so nobody mistakes them for the real canteen's food. Colours are token classes.
 */

function Steam({ x }: { x: number }) {
  return (
    <path
      d={`M${x} 34c-5 -6 5 -9 0 -16M${x + 12} 36c-5 -6 5 -9 0 -16`}
      className="fill-none stroke-cream-400"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  );
}

function Plate() {
  return (
    <>
      <ellipse cx="80" cy="78" rx="62" ry="24" className="fill-cream-300" />
      <ellipse
        cx="80"
        cy="74"
        rx="62"
        ry="24"
        className="fill-white stroke-cream-300"
        strokeWidth="2"
      />
      <ellipse cx="80" cy="74" rx="46" ry="16" className="fill-cream-50" />
    </>
  );
}

function Dosa() {
  return (
    <>
      <Plate />
      <path
        d="M38 76 L104 50 Q116 54 110 66 L52 86 Q38 86 38 76Z"
        className="fill-brand-gold-strong"
      />
      <path d="M38 76 L104 50 Q110 52 108 58 L46 82 Q38 82 38 76Z" className="fill-brand-gold" />
      <path
        d="M58 72l34 -13M56 79l40 -15"
        className="stroke-cream-700/40"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse
        cx="118"
        cy="80"
        rx="11"
        ry="6"
        className="fill-white stroke-cream-400"
        strokeWidth="1.5"
      />
      <ellipse cx="118" cy="79" rx="7.5" ry="3.5" className="fill-veg/70" />
      <ellipse
        cx="96"
        cy="88"
        rx="11"
        ry="6"
        className="fill-white stroke-cream-400"
        strokeWidth="1.5"
      />
      <ellipse cx="96" cy="87" rx="7.5" ry="3.5" className="fill-nonveg/70" />
    </>
  );
}

function Bowl() {
  return (
    <>
      <Steam x={68} />
      <ellipse cx="80" cy="98" rx="40" ry="8" className="fill-cream-300" />
      <path d="M32 62 Q80 44 128 62 Q124 98 80 100 Q36 98 32 62Z" className="fill-brand-royal" />
      <ellipse cx="80" cy="62" rx="48" ry="13" className="fill-brand-navy" />
      <path d="M40 62 Q80 36 120 62 Q80 72 40 62Z" className="fill-brand-gold" />
      <path
        d="M50 58 Q80 42 110 58"
        className="fill-none stroke-cream-50"
        strokeWidth="3"
        strokeDasharray="2 7"
        strokeLinecap="round"
      />
      <path
        d="M58 63 Q80 52 104 62"
        className="fill-none stroke-cream-50"
        strokeWidth="3"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />
      <circle cx="70" cy="53" r="3.5" className="fill-veg" />
      <circle cx="92" cy="55" r="3" className="fill-nonveg" />
      <circle cx="82" cy="49" r="2.5" className="fill-veg" />
    </>
  );
}

function Snack() {
  return (
    <>
      <Plate />
      <path
        d="M44 82 L66 48 Q70 44 74 48 L92 82 Q68 92 44 82Z"
        className="fill-brand-gold-strong"
      />
      <path d="M50 80 L68 52 L84 80 Q67 86 50 80Z" className="fill-brand-gold" />
      <path
        d="M76 86 L96 56 Q100 52 104 56 L120 84 Q98 94 76 86Z"
        className="fill-brand-gold-strong"
      />
      <path d="M82 84 L99 60 L113 83 Q98 88 82 84Z" className="fill-brand-gold" />
      <ellipse
        cx="116"
        cy="62"
        rx="11"
        ry="6"
        className="fill-white stroke-cream-400"
        strokeWidth="1.5"
      />
      <ellipse cx="116" cy="61" rx="7.5" ry="3.5" className="fill-veg/70" />
    </>
  );
}

function Cup() {
  return (
    <>
      <Steam x={70} />
      <ellipse cx="80" cy="100" rx="38" ry="8" className="fill-cream-300" />
      <ellipse
        cx="80"
        cy="97"
        rx="34"
        ry="7"
        className="fill-white stroke-cream-300"
        strokeWidth="2"
      />
      <path
        d="M58 46 L64 94 Q80 100 96 94 L102 46Z"
        className="fill-white/80 stroke-cream-400"
        strokeWidth="2"
      />
      <path d="M60 58 L64.5 92 Q80 97 95.5 92 L100 58Z" className="fill-cream-600" />
      <ellipse cx="80" cy="58" rx="20" ry="4.5" className="fill-cream-500" />
      <ellipse
        cx="80"
        cy="46"
        rx="22"
        ry="5"
        className="fill-none stroke-cream-400"
        strokeWidth="2"
      />
    </>
  );
}

const drawings: Record<FoodIllustrationKind, () => JSX.Element> = {
  dosa: Dosa,
  bowl: Bowl,
  snack: Snack,
  cup: Cup,
};

export function FoodIllustration({
  kind,
  className,
}: {
  kind: FoodIllustrationKind;
  className?: string;
}) {
  const Drawing = drawings[kind];
  return (
    <svg
      viewBox="0 0 160 120"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cx("block bg-cream-100", className)}
    >
      <circle cx="124" cy="22" r="46" className="fill-brand-gold/20" />
      <circle cx="22" cy="108" r="34" className="fill-cream-200" />
      <Drawing />
    </svg>
  );
}
