/**
 * A menu item as the frontend sees it. Field names follow the Phase 1
 * menu_items table; the real type will be generated from the API later.
 */
export type FoodIllustrationKind = "dosa" | "bowl" | "snack" | "cup";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  /** Whole paise, never rupees with decimals. */
  pricePaise: number;
  isVeg: boolean;
  prepMinutes: number;
  /** Cannot be delivered to staffrooms. */
  pickupOnly: boolean;
  /** false = sold out: shown greyed out, never hidden. */
  isAvailable: boolean;
  /** Placeholder data, shown with a DEMO badge. */
  isDemo: boolean;
  /** Which illustrated placeholder to draw until real photos are approved. */
  illustration: FoodIllustrationKind;
};
