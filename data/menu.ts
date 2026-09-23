/* STEP 2 — Vee menu data. Single source of truth for every item.
   Transcribed from the full menu photo (2026-09-21). Prices in EGP.
   Changing a name/price = one-line edit here, every page follows. */

export const PAGE_IDS = [
  "hero",
  "hot",
  "iced",
  "frappe",
  "fresh",
  "matcha",
  "food",
] as const;

export type PageId = (typeof PAGE_IDS)[number];

export interface MenuPage {
  id: PageId;
  /** Navbar chip label (menu language) */
  en: string;
  /** Navbar chip label (poster language) */
  ar: string;
}

export const PAGES: MenuPage[] = [
  { id: "hero", en: "Home", ar: "الرئيسية" },
  { id: "hot", en: "Hot", ar: "ساخن" },
  { id: "iced", en: "Iced Coffee", ar: "قهوة مثلجة" },
  { id: "frappe", en: "Frappe", ar: "فرابيه" },
  { id: "fresh", en: "Fresh", ar: "فريش" },
  { id: "matcha", en: "Matcha", ar: "ماتشا" },
  { id: "food", en: "Food", ar: "أكل" },
];

export interface MenuItem {
  id: string;
  name: string;
  /** Base/single price in EGP */
  price: number;
  /** Shown instead of price when the item has a range (e.g. pastry bites) */
  priceRange?: [number, number];
  /** Which of the 7 pages renders this item (signature lives on hero) */
  page: PageId;
  /** Flavor list / variant note printed under the name */
  note?: string;
}

export const ITEMS: MenuItem[] = [
  // ---- Signature (rendered inside the merged hero page) ----
  { id: "sig-vee60", name: "Vee 60 (Hot/Iced)", price: 135, page: "hero" },
  { id: "sig-aeropress", name: "Aeropress", price: 120, page: "hero" },

  // ---- Hot: HOT COFFEE (16) + HOT DRINKS (5) ----
  { id: "hot-espresso", name: "Espresso", price: 75, page: "hot" },
  { id: "hot-french", name: "French Coffee", price: 75, page: "hot" },
  { id: "hot-turkish", name: "Turkish Coffee", price: 65, page: "hot" },
  { id: "hot-cortado", name: "Cortado", price: 80, page: "hot" },
  { id: "hot-flat-white", name: "Flat White", price: 95, page: "hot" },
  { id: "hot-cappuccino", name: "Cappuccino", price: 105, page: "hot" },
  { id: "hot-white-mocha", name: "White Mocha", price: 110, page: "hot" },
  { id: "hot-mocha", name: "Mocha", price: 115, page: "hot" },
  { id: "hot-spanish-latte", name: "Spanish Latte", price: 120, page: "hot" },
  {
    id: "hot-caramel-macchiato",
    name: "Caramel Macchiato",
    price: 120,
    page: "hot",
  },
  { id: "hot-lutas-latte", name: "Lutas Latte", price: 125, page: "hot" },
  {
    id: "hot-salted-caramel",
    name: "Salted Caramel Latte",
    price: 125,
    page: "hot",
  },
  { id: "hot-dolce-latte", name: "Dolce Latte", price: 125, page: "hot" },
  {
    id: "hot-butter-scotch",
    name: "Butter Scotch Latte",
    price: 125,
    page: "hot",
  },
  { id: "hot-toffenut", name: "Toffenut Latte", price: 130, page: "hot" },
  { id: "hot-pistachio", name: "Pistachio Latte", price: 135, page: "hot" },
  {
    id: "hot-choc-classic",
    name: "Hot Chocolate Classic Dark/White",
    price: 120,
    page: "hot",
  },
  {
    id: "hot-choc-strawberry",
    name: "Hot Chocolate Strawberry",
    price: 130,
    page: "hot",
  },
  { id: "hot-potato-latte", name: "Potato Latte", price: 120, page: "hot" },
  { id: "hot-winter-spice", name: "Winter Spice", price: 115, page: "hot" },
  { id: "hot-tea", name: "Tea", price: 70, page: "hot" },

  // ---- Iced Coffee (8) ----
  { id: "iced-latte", name: "Ice Latte", price: 120, page: "iced" },
  { id: "iced-dolce", name: "Ice Dolce Latte", price: 120, page: "iced" },
  {
    id: "iced-spanish",
    name: "Ice Spanish Latte",
    price: 125,
    page: "iced",
  },
  {
    id: "iced-caramel-macchiato",
    name: "Ice Caramel Macchiato",
    price: 125,
    page: "iced",
  },
  {
    id: "iced-mocha",
    name: "Ice Mocha Dark/White",
    price: 120,
    page: "iced",
  },
  { id: "iced-americano", name: "Ice Americano", price: 105, page: "iced" },
  {
    id: "iced-salted-caramel",
    name: "Ice Salted Caramel",
    price: 125,
    page: "iced",
  },
  {
    id: "iced-pistachio",
    name: "Ice Pistachio Latte",
    price: 135,
    page: "iced",
  },

  // ---- Frappe: WITH COFFEE (5) + NON COFFEE (3) ----
  {
    id: "frappe-base",
    name: "Frappe with Coffee",
    price: 120,
    page: "frappe",
    note: "espresso · vanilla · caramel · mocha · white mocha · coconut",
  },
  { id: "frappe-lutas", name: "Frappe Lutas", price: 125, page: "frappe" },
  {
    id: "frappe-pistachio",
    name: "Frappe Pistachio",
    price: 130,
    page: "frappe",
  },
  {
    id: "frappe-butter-scotch",
    name: "Butter Scotch Frappe",
    price: 120,
    page: "frappe",
  },
  { id: "frappe-dolce", name: "Dolce Frappe", price: 120, page: "frappe" },
  {
    id: "frappe-non-base",
    name: "Non Coffee Frappe",
    price: 110,
    page: "frappe",
    note: "caramel · lutas · oreo · peach · blueberry",
  },
  {
    id: "frappe-nutella",
    name: "Nutella Frappe",
    price: 115,
    page: "frappe",
  },
  {
    id: "frappe-cookies",
    name: "Cookies Frappe",
    price: 120,
    page: "frappe",
  },

  // ---- Fresh: SUMMER SMOOTHIE (8) + ICED DRINKS (8) ----
  { id: "fresh-kiwi-lemon", name: "Kiwi Lemon", price: 125, page: "fresh" },
  { id: "fresh-green-apple", name: "Green Apple", price: 125, page: "fresh" },
  { id: "fresh-karkade-sm", name: "Karkade", price: 125, page: "fresh" },
  { id: "fresh-blue-lemon", name: "Blue Lemon", price: 125, page: "fresh" },
  { id: "fresh-strawberry", name: "Strawberry", price: 115, page: "fresh" },
  { id: "fresh-mango", name: "Mango", price: 110, page: "fresh" },
  { id: "fresh-peach", name: "Peach", price: 110, page: "fresh" },
  {
    id: "fresh-mix-can",
    name: "Mix Can Smoothie",
    price: 135,
    page: "fresh",
  },
  { id: "fresh-karkade", name: "Karkade", price: 90, page: "fresh" },
  { id: "fresh-ice-tea", name: "Ice Tea", price: 95, page: "fresh" },
  { id: "fresh-soda-mojito", name: "Soda Mojito", price: 120, page: "fresh" },
  {
    id: "fresh-redbull-mojito",
    name: "Red Bull Mojito",
    price: 135,
    page: "fresh",
  },
  { id: "fresh-pina-colada", name: "Pina Colada", price: 120, page: "fresh" },
  {
    id: "fresh-passion-lemonade",
    name: "Passion Fruit Lemonade",
    price: 105,
    page: "fresh",
  },
  {
    id: "fresh-choc-cream",
    name: "Ice Chocolate Cream",
    price: 125,
    page: "fresh",
  },
  {
    id: "fresh-white-choc-strawberry",
    name: "Ice White Chocolate Strawberry",
    price: 120,
    page: "fresh",
  },

  // ---- Matcha Corner (7) ----
  {
    id: "matcha-honey",
    name: "Honey Sweeten",
    price: 120,
    page: "matcha",
  },
  {
    id: "matcha-strawberry",
    name: "Strawberry Matcha",
    price: 145,
    page: "matcha",
    note: "flavored",
  },
  {
    id: "matcha-mango",
    name: "Mango Matcha",
    price: 145,
    page: "matcha",
    note: "flavored",
  },
  {
    id: "matcha-peach",
    name: "Peach Matcha",
    price: 145,
    page: "matcha",
    note: "flavored",
  },
  {
    id: "matcha-coconut",
    name: "Coconut Matcha",
    price: 130,
    page: "matcha",
    note: "flavored",
  },
  {
    id: "matcha-vanilla",
    name: "Vanilla Matcha",
    price: 130,
    page: "matcha",
    note: "flavored",
  },
  {
    id: "matcha-salted-caramel",
    name: "Salted Caramel Matcha",
    price: 145,
    page: "matcha",
    note: "flavored",
  },

  // ---- Food: BAKERY & PASTRY + SANDWICHES & SALADS ----
  {
    id: "food-croissant-sweet",
    name: "Croissant Cheese / Pistachio / Nutella",
    price: 120,
    page: "food",
  },
  {
    id: "food-croissant-turkey",
    name: "Croissant Turkey / Kiri Flat",
    price: 125,
    page: "food",
  },
  {
    id: "food-pastry-bites",
    name: "Pastry Bites: Muffins / English Cake / Donuts / Cookies",
    price: 80,
    priceRange: [80, 85],
    page: "food",
  },
  {
    id: "food-turkey-sandwich",
    name: "Turkey Sandwich",
    price: 120,
    page: "food",
  },
  { id: "food-greek-salad", name: "Greek Salad", price: 120, page: "food" },
  {
    id: "food-caesar-salad",
    name: "Chicken Caesar Salad",
    price: 120,
    page: "food",
  },
  {
    id: "food-tandoori",
    name: "Chicken Tandoori",
    price: 130,
    page: "food",
  },
  {
    id: "food-pesto-sandwich",
    name: "Chicken Pesto Sandwich",
    price: 130,
    page: "food",
  },
];

/** Items for one page, in menu order. Hero returns its 2 signature items. */
export function itemsForPage(page: PageId): MenuItem[] {
  return ITEMS.filter((item) => item.page === page);
}

/** "135" or "80–85" for ranged items. Currency symbol decided at render. */
export function formatPrice(item: MenuItem): string {
  if (item.priceRange) return `${item.priceRange[0]}–${item.priceRange[1]}`;
  return `${item.price}`;
}
