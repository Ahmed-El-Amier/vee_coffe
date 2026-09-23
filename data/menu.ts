/* STEP 2 — Vee menu data. Single source of truth for every item.
   Transcribed from the full menu photo (2026-09-21). Prices in EGP.
   Every item carries a short EN description (researched 2026-09-23:
   Lutas = Lotus Biscoff, Potato Latte = Korean sweet-potato style,
   Dolce = condensed-milk style).
   Changing a name/price/description = one-line edit here. */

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
  /** Navbar chip + page title */
  en: string;
}

export const PAGES: MenuPage[] = [
  { id: "hero", en: "Home" },
  { id: "hot", en: "Hot" },
  { id: "iced", en: "Iced Coffee" },
  { id: "frappe", en: "Frappe" },
  { id: "fresh", en: "Fresh" },
  { id: "matcha", en: "Matcha" },
  { id: "food", en: "Food" },
];

export interface MenuItem {
  id: string;
  name: string;
  /** Base/single price in EGP */
  price: number;
  /** Shown instead of price when the item has a range (e.g. pastry bites) */
  priceRange?: [number, number];
  /** Which of the 7 pages renders this item */
  page: PageId;
  /** Short description / flavor list printed under the name */
  note?: string;
}

export const ITEMS: MenuItem[] = [
  // ---- Hot: house signature first, then HOT COFFEE (16) + HOT DRINKS (5) ----
  {
    id: "sig-vee60",
    name: "Vee 60 (Hot/Iced)",
    price: 135,
    page: "hot",
    note: "Our signature slow-brew pour-over",
  },
  {
    id: "sig-aeropress",
    name: "Aeropress",
    price: 120,
    page: "hot",
    note: "Clean, smooth pressure brew",
  },
  {
    id: "hot-espresso",
    name: "Espresso",
    price: 75,
    page: "hot",
    note: "Intense single shot",
  },
  {
    id: "hot-french",
    name: "French Coffee",
    price: 75,
    page: "hot",
    note: "Silky milk-softened classic",
  },
  {
    id: "hot-turkish",
    name: "Turkish Coffee",
    price: 65,
    page: "hot",
    note: "Traditional, thick and strong",
  },
  {
    id: "hot-cortado",
    name: "Cortado",
    price: 80,
    page: "hot",
    note: "Espresso cut with warm milk",
  },
  {
    id: "hot-flat-white",
    name: "Flat White",
    price: 95,
    page: "hot",
    note: "Double shot, velvety micro-foam",
  },
  {
    id: "hot-cappuccino",
    name: "Cappuccino",
    price: 105,
    page: "hot",
    note: "Bold espresso under thick foam",
  },
  {
    id: "hot-white-mocha",
    name: "White Mocha",
    price: 110,
    page: "hot",
    note: "Espresso, white chocolate, milk",
  },
  {
    id: "hot-mocha",
    name: "Mocha",
    price: 115,
    page: "hot",
    note: "Espresso meets dark chocolate",
  },
  {
    id: "hot-spanish-latte",
    name: "Spanish Latte",
    price: 120,
    page: "hot",
    note: "Sweet condensed-milk latte",
  },
  {
    id: "hot-caramel-macchiato",
    name: "Caramel Macchiato",
    price: 120,
    page: "hot",
    note: "Layered vanilla milk, caramel drizzle",
  },
  {
    id: "hot-lutas-latte",
    name: "Lutas Latte",
    price: 125,
    page: "hot",
    note: "Lotus Biscoff caramel latte",
  },
  {
    id: "hot-salted-caramel",
    name: "Salted Caramel Latte",
    price: 125,
    page: "hot",
    note: "Caramel with a salty kick",
  },
  {
    id: "hot-dolce-latte",
    name: "Dolce Latte",
    price: 125,
    page: "hot",
    note: "Condensed-milk sweet latte",
  },
  {
    id: "hot-butter-scotch",
    name: "Butter Scotch Latte",
    price: 125,
    page: "hot",
    note: "Buttery brown-sugar latte",
  },
  {
    id: "hot-toffenut",
    name: "Toffenut Latte",
    price: 130,
    page: "hot",
    note: "Toffee and roasted hazelnut",
  },
  {
    id: "hot-pistachio",
    name: "Pistachio Latte",
    price: 135,
    page: "hot",
    note: "Nutty pistachio, smooth milk",
  },
  {
    id: "hot-choc-classic",
    name: "Hot Chocolate Classic Dark/White",
    price: 120,
    page: "hot",
    note: "Dark or white, extra thick",
  },
  {
    id: "hot-choc-strawberry",
    name: "Hot Chocolate Strawberry",
    price: 130,
    page: "hot",
    note: "Strawberry-swirled chocolate",
  },
  {
    id: "hot-potato-latte",
    name: "Potato Latte",
    price: 120,
    page: "hot",
    note: "Creamy roasted sweet potato",
  },
  {
    id: "hot-winter-spice",
    name: "Winter Spice",
    price: 115,
    page: "hot",
    note: "Warming cinnamon winter blend",
  },
  { id: "hot-tea", name: "Tea", price: 70, page: "hot", note: "Classic hot tea" },

  // ---- Iced Coffee (8) ----
  {
    id: "iced-latte",
    name: "Ice Latte",
    price: 120,
    page: "iced",
    note: "Chilled espresso and milk",
  },
  {
    id: "iced-dolce",
    name: "Ice Dolce Latte",
    price: 120,
    page: "iced",
    note: "Condensed-milk iced latte",
  },
  {
    id: "iced-spanish",
    name: "Ice Spanish Latte",
    price: 125,
    page: "iced",
    note: "Sweet condensed milk over ice",
  },
  {
    id: "iced-caramel-macchiato",
    name: "Ice Caramel Macchiato",
    price: 125,
    page: "iced",
    note: "Layered and caramel-crowned",
  },
  {
    id: "iced-mocha",
    name: "Ice Mocha Dark/White",
    price: 120,
    page: "iced",
    note: "Dark or white chocolate, iced",
  },
  {
    id: "iced-americano",
    name: "Ice Americano",
    price: 105,
    page: "iced",
    note: "Long, black and refreshing",
  },
  {
    id: "iced-salted-caramel",
    name: "Ice Salted Caramel",
    price: 125,
    page: "iced",
    note: "Salty-sweet iced treat",
  },
  {
    id: "iced-pistachio",
    name: "Ice Pistachio Latte",
    price: 135,
    page: "iced",
    note: "Iced nutty pistachio latte",
  },

  // ---- Frappe: WITH COFFEE (5) + NON COFFEE (3) ----
  {
    id: "frappe-base",
    name: "Frappe with Coffee",
    price: 120,
    page: "frappe",
    note: "espresso · vanilla · caramel · mocha · white mocha · coconut",
  },
  {
    id: "frappe-lutas",
    name: "Frappe Lutas",
    price: 125,
    page: "frappe",
    note: "Lotus Biscoff blended ice",
  },
  {
    id: "frappe-pistachio",
    name: "Frappe Pistachio",
    price: 130,
    page: "frappe",
    note: "Pistachio cream frappe",
  },
  {
    id: "frappe-butter-scotch",
    name: "Butter Scotch Frappe",
    price: 120,
    page: "frappe",
    note: "Buttery caramel blend",
  },
  {
    id: "frappe-dolce",
    name: "Dolce Frappe",
    price: 120,
    page: "frappe",
    note: "Sweet milk blended ice",
  },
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
    note: "Hazelnut-chocolate indulgence",
  },
  {
    id: "frappe-cookies",
    name: "Cookies Frappe",
    price: 120,
    page: "frappe",
    note: "Cookies-and-cream crunch",
  },

  // ---- Fresh: SUMMER SMOOTHIE (8) + ICED DRINKS (8) ----
  {
    id: "fresh-kiwi-lemon",
    name: "Kiwi Lemon",
    price: 125,
    page: "fresh",
    note: "Tangy kiwi lemonade",
  },
  {
    id: "fresh-green-apple",
    name: "Green Apple",
    price: 125,
    page: "fresh",
    note: "Crisp sour-apple chill",
  },
  {
    id: "fresh-karkade-sm",
    name: "Karkade",
    price: 125,
    page: "fresh",
    note: "Floral hibiscus smoothie",
  },
  {
    id: "fresh-blue-lemon",
    name: "Blue Lemon",
    price: 125,
    page: "fresh",
    note: "Citrus with a blue twist",
  },
  {
    id: "fresh-strawberry",
    name: "Strawberry",
    price: 115,
    page: "fresh",
    note: "Fresh blended strawberries",
  },
  {
    id: "fresh-mango",
    name: "Mango",
    price: 110,
    page: "fresh",
    note: "Ripe mango, thick and sweet",
  },
  {
    id: "fresh-peach",
    name: "Peach",
    price: 110,
    page: "fresh",
    note: "Soft juicy peach blend",
  },
  {
    id: "fresh-mix-can",
    name: "Mix Can Smoothie",
    price: 135,
    page: "fresh",
    note: "Everything-fruit power mix",
  },
  {
    id: "fresh-karkade",
    name: "Karkade",
    price: 90,
    page: "fresh",
    note: "Classic iced hibiscus",
  },
  {
    id: "fresh-ice-tea",
    name: "Ice Tea",
    price: 95,
    page: "fresh",
    note: "Chilled black tea, lemony",
  },
  {
    id: "fresh-soda-mojito",
    name: "Soda Mojito",
    price: 120,
    page: "fresh",
    note: "Mint-lime fizzy cooler",
  },
  {
    id: "fresh-redbull-mojito",
    name: "Red Bull Mojito",
    price: 135,
    page: "fresh",
    note: "Energy kick with mint and lime",
  },
  {
    id: "fresh-pina-colada",
    name: "Pina Colada",
    price: 120,
    page: "fresh",
    note: "Pineapple-coconut, zero alcohol",
  },
  {
    id: "fresh-passion-lemonade",
    name: "Passion Fruit Lemonade",
    price: 105,
    page: "fresh",
    note: "Tropical passionfruit spark",
  },
  {
    id: "fresh-choc-cream",
    name: "Ice Chocolate Cream",
    price: 125,
    page: "fresh",
    note: "Chocolate blended with cream",
  },
  {
    id: "fresh-white-choc-strawberry",
    name: "Ice White Chocolate Strawberry",
    price: 120,
    page: "fresh",
    note: "Strawberry white-choc ice",
  },

  // ---- Matcha Corner (7) ----
  {
    id: "matcha-honey",
    name: "Honey Sweeten",
    price: 120,
    page: "matcha",
    note: "Matcha softened with honey",
  },
  {
    id: "matcha-strawberry",
    name: "Strawberry Matcha",
    price: 145,
    page: "matcha",
    note: "Sweet strawberry matcha",
  },
  {
    id: "matcha-mango",
    name: "Mango Matcha",
    price: 145,
    page: "matcha",
    note: "Tropical mango matcha",
  },
  {
    id: "matcha-peach",
    name: "Peach Matcha",
    price: 145,
    page: "matcha",
    note: "Juicy peach matcha",
  },
  {
    id: "matcha-coconut",
    name: "Coconut Matcha",
    price: 130,
    page: "matcha",
    note: "Creamy coconut matcha",
  },
  {
    id: "matcha-vanilla",
    name: "Vanilla Matcha",
    price: 130,
    page: "matcha",
    note: "Soft vanilla matcha",
  },
  {
    id: "matcha-salted-caramel",
    name: "Salted Caramel Matcha",
    price: 145,
    page: "matcha",
    note: "Salty-sweet caramel matcha",
  },

  // ---- Food: BAKERY & PASTRY + SANDWICHES & SALADS ----
  {
    id: "food-croissant-sweet",
    name: "Croissant Cheese / Pistachio / Nutella",
    price: 120,
    page: "food",
    note: "Flaky, stuffed your way",
  },
  {
    id: "food-croissant-turkey",
    name: "Croissant Turkey / Kiri Flat",
    price: 125,
    page: "food",
    note: "Turkey or creamy Kiri",
  },
  {
    id: "food-pastry-bites",
    name: "Pastry Bites: Muffins / English Cake / Donuts / Cookies",
    price: 80,
    priceRange: [80, 85],
    page: "food",
    note: "Fresh daily selection",
  },
  {
    id: "food-turkey-sandwich",
    name: "Turkey Sandwich",
    price: 120,
    page: "food",
    note: "Light smoked-turkey sandwich",
  },
  {
    id: "food-greek-salad",
    name: "Greek Salad",
    price: 120,
    page: "food",
    note: "Feta, olives, fresh crunch",
  },
  {
    id: "food-caesar-salad",
    name: "Chicken Caesar Salad",
    price: 120,
    page: "food",
    note: "Chicken, parmesan, Caesar dressing",
  },
  {
    id: "food-tandoori",
    name: "Chicken Tandoori",
    price: 130,
    page: "food",
    note: "Spiced tandoori chicken",
  },
  {
    id: "food-pesto-sandwich",
    name: "Chicken Pesto Sandwich",
    price: 130,
    page: "food",
    note: "Basil-pesto chicken sandwich",
  },
];

/** Items for one page, in menu order. */
export function itemsForPage(page: PageId): MenuItem[] {
  return ITEMS.filter((item) => item.page === page);
}

/** "135" or "80–85" for ranged items. Currency symbol decided at render. */
export function formatPrice(item: MenuItem): string {
  if (item.priceRange) return `${item.priceRange[0]}–${item.priceRange[1]}`;
  return `${item.price}`;
}
