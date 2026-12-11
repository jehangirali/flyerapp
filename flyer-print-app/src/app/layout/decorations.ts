/** Purely decorative images that have no JSON data source (photos, heading graphics, logos, icons). */
export interface DecorationImage {
  src: string;
  alt: string;
  left: number;
  top: number;
  width: number;
  height: number;
}

export const PAGE1_BACKGROUND = 'flyer/background-1.webp';
export const PAGE2_BACKGROUND = 'flyer/background-2.webp';

export const PAGE1_IMAGES: DecorationImage[] = [
  { src: 'flyer/p1-pizza-top.png', alt: 'Pizza mit frischem Belag', left: 327.46504, top: 0, width: 236.07945, height: 59.40063 },
  { src: 'flyer/p1-pizza-02.png', alt: 'Pizza', left: 403.6197, top: 110.42426, width: 156.11705, height: 104.33188 },
  { src: 'flyer/p1-pizza-03.png', alt: 'Pizza', left: 403.6197, top: 232.27171, width: 156.11705, height: 108.90116 },
  { src: 'flyer/p1-pizza-04.png', alt: 'Pizza', left: 403.6197, top: 346.5037, width: 156.11705, height: 95.19332 },
  { src: 'flyer/p1-pizza-05.png', alt: 'Pizza', left: 403.6197, top: 453.12023, width: 156.11705, height: 108.90116 },
  { src: 'flyer/p1-calzone.png', alt: 'Calzone mit Sauce', left: 407.42743, top: 562.02139, width: 156.11705, height: 110.42426 },
  { src: 'flyer/p1-spaghetti.png', alt: 'Spaghetti Bolognese', left: 874.25549, top: 59.40063, width: 248.26419, height: 114.23199 },
  { src: 'flyer/p1-rigatoni.png', alt: 'Rigatoni', left: 594.00635, top: 205.61758, width: 209.42531, height: 129.46292 },
  { src: 'flyer/p1-salad.png', alt: 'Gemischter Salat', left: 830.08579, top: 415.0429, width: 292.43389, height: 249.02574 },
  { src: 'flyer/p1-schnitzel.webp', alt: 'Schnitzel mit Pommes', left: 595.52944, top: 685.39194, width: 249.78728, height: 108.13962 },
  { src: 'flyer/p1-heading-pizza.png', alt: 'Pizza heading', left: 16.75403, top: 17.51557, width: 222.37161, height: 57.11599 },
  { src: 'flyer/p1-heading-spaghetti.png', alt: 'Spaghetti heading', left: 856.73992, top: 15.23093, width: 265.77976, height: 46.45434 },
  { src: 'flyer/p1-heading-rigatoni.png', alt: 'Rigatoni heading', left: 590.96016, top: 159.92479, width: 236.84099, height: 44.1697 },
  { src: 'flyer/p1-heading-salat.png', alt: 'Salat heading', left: 859.02456, top: 321.37266, width: 263.49512, height: 62.44682 },
  { src: 'flyer/p1-heading-schnitzel.png', alt: 'Schnitzel heading', left: 596.29099, top: 647.31461, width: 246.7411, height: 57.87754 },
  { src: 'flyer/p1-heading-calzone.png', alt: 'Pizza Calzone heading', left: 121.08591, top: 526.99025, width: 261.97203, height: 32.7465 },
  { src: 'flyer/p1-salad-caption.png', alt: 'Salad dressing caption', left: 852.93219, top: 386.86567, width: 269.5875, height: 35.79269 },
];

export const PAGE2_IMAGES: DecorationImage[] = [
  { src: 'flyer/p2-nuggets.png', alt: 'Chicken nuggets', left: 335.0805, top: 72.34693, width: 198.00212, height: 106.61652 },
  { src: 'flyer/p2-burger-chicken.png', alt: 'Crispy chicken burger', left: 274.15678, top: 148.50159, width: 190.38665, height: 118.03972 },
  { src: 'flyer/p2-burger-beef.png', alt: 'Beef burger', left: 430.27383, top: 163.73252, width: 163.73252, height: 110.42426 },
  { src: 'flyer/p2-fries.png', alt: 'Fries and sauce', left: 319.84957, top: 251.31038, width: 228.46398, height: 121.84746 },
  { src: 'flyer/p2-indian-dish.png', alt: 'Indian chicken dish', left: 0, top: 369.3501, width: 129.46292, height: 178.96345 },
  { src: 'flyer/p2-milano-logo.png', alt: 'Milano Burger logo', left: 792.00846, top: 22.8464, width: 110.42426, height: 102.80879 },
  { src: 'flyer/p2-halal-logo.png', alt: 'Halal food logo', left: 944.31778, top: 443.98167, width: 178.2019, height: 147.74004 },
  { src: 'flyer/p2-meter-pizza.webp', alt: 'One meter pizza promotional image', left: 0, top: 555.92902, width: 1122.51969, height: 205.61758 },
  { src: 'flyer/p2-offer-salad.png', alt: 'Daily offer salad photo', left: 601.62181, top: 232.27171, width: 110.42426, height: 54.83136 },
  { src: 'flyer/p2-offer-pizza.png', alt: 'Daily offer pizza photo', left: 772.9698, top: 237.60254, width: 114.23199, height: 50.26208 },
  { src: 'flyer/p2-offer-spaghetti.png', alt: 'Daily offer spaghetti photo', left: 944.31778, top: 232.27171, width: 118.03972, height: 57.11599 },
  { src: 'flyer/p2-allergen-panel.webp', alt: 'Additives and allergen information', left: 312.23411, top: 587.15243, width: 233.03326, height: 166.01716 },
  { src: 'flyer/p2-phone-icon.png', alt: 'Telephone icon', left: 571.15995, top: 401.33506, width: 65.49301, height: 70.82383 },
  { src: 'flyer/p2-whatsapp-icon.png', alt: 'WhatsApp icon', left: 577.25232, top: 468.35116, width: 47.21589, height: 57.11599 },
  { src: 'flyer/p2-heading-snacks.png', alt: 'Snacks heading', left: 306.14173, top: 15.23093, width: 250.54883, height: 72.34693 },
  { src: 'flyer/p2-heading-indische.png', alt: 'Indische heading', left: 57.87754, top: 361.73463, width: 229.98707, height: 47.21589 },
  { src: 'flyer/p2-heading-gerichte.png', alt: 'Gerichte heading', left: 57.87754, top: 485.86673, width: 230.74862, height: 47.21589 },
  { src: 'flyer/p2-heading-getraenke.png', alt: 'Getränke heading', left: 119.56282, top: 562.02139, width: 222.37161, height: 36.55424 },
  { src: 'flyer/p2-heading-pizzeria.png', alt: 'Pizzeria Milano heading', left: 571.92149, top: 12.94629, width: 228.46398, height: 110.42426 },
  { src: 'flyer/p2-heading-burger.png', alt: 'Burger heading', left: 887.20179, top: 21.3233, width: 235.3179, height: 60.92373 },
];

/**
 * Weekly daily-special promo (page 2 "TAGESANGEBOTE"). There is no equivalent data in milano.json,
 * so this stays a static editable table until the shop provides a real data source for it.
 */
export interface DailyOffer {
  day: string;
  label: string;
  price: string;
  note?: string;
}

export const DAILY_OFFERS: DailyOffer[] = [
  { day: 'MONTAG', label: 'ALLE SALATE', price: '7,00 €' },
  { day: 'DIENSTAG', label: 'PIZZATAG', price: '7,00 €', note: 'klein / 8,50 € groß' },
  { day: 'MITTWOCH', label: 'NUDELTAG', price: '8,50 €' },
];

/** Second contact number - not modeled in milano.json (only shop.telephone exists), kept as a static fallback. */
export const SECONDARY_PHONE = '0178 - 299 19 38';
