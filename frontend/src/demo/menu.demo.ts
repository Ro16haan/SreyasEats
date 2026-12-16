import type { MenuItem } from "../types/menu";

/**
 * DEMO menu data for design previews only.
 * These are NOT the real Sreyas canteen items or prices (Phase 0: never invent
 * the actual menu). Every item is flagged isDemo and shows a DEMO badge.
 */
export const demoMenu: MenuItem[] = [
  {
    id: "demo-dosa",
    name: "Masala Dosa",
    description: "Crisp dosa with spiced potato filling, served with chutney and sambar.",
    pricePaise: 4500,
    isVeg: true,
    prepMinutes: 8,
    pickupOnly: false,
    isAvailable: true,
    isDemo: true,
    illustration: "dosa",
  },
  {
    id: "demo-biryani",
    name: "Chicken Dum Biryani",
    description: "Fragrant basmati rice layered with chicken, served with raita.",
    pricePaise: 12000,
    isVeg: false,
    prepMinutes: 12,
    pickupOnly: false,
    isAvailable: true,
    isDemo: true,
    illustration: "bowl",
  },
  {
    id: "demo-samosa",
    name: "Samosa (2 pieces)",
    description: "Golden pastry with a peas and potato filling, with mint chutney.",
    pricePaise: 2500,
    isVeg: true,
    prepMinutes: 3,
    pickupOnly: false,
    isAvailable: false,
    isDemo: true,
    illustration: "snack",
  },
  {
    id: "demo-chai",
    name: "Irani Chai",
    description: "Slow-brewed milk tea. Best collected hot at the counter.",
    pricePaise: 1500,
    isVeg: true,
    prepMinutes: 2,
    pickupOnly: true,
    isAvailable: true,
    isDemo: true,
    illustration: "cup",
  },
];
