/** Pixel layout for one menu item row, transcribed from the original print template's inline styles. */
export interface RowLayout {
  code: string;
  left: number;
  top: number;
  width: number;
  rowHeight: number;
  fontSize: number;
  gray: boolean;
  itemNoLeft: number;
  dishLeft: number;
  dishWidth: number;
  /** One entry per price column shown for this row (some rows show 2 sizes, most show 1). */
  prices: { left: number; width: number }[];
  descMarginLeft: number;
}

const DESC_FONT_SIZE = 12.18475;
const DESC_LINE_HEIGHT = 13.0986;

export const DESCRIPTION_STYLE = {
  fontSize: DESC_FONT_SIZE,
  lineHeight: DESC_LINE_HEIGHT,
};

/** Page 1: Pizza / 1m XXL Pizza / Calzone / Pasta / Salate / Schnitzel. */
export const PAGE1_ROWS: RowLayout[] = [
  // Pizzen (26cm / 30cm)
  { code: '01', left: 20.56176, top: 85.29322, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '02', left: 20.56176, top: 102.80879, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: false, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '03', left: 20.56176, top: 120.32436, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '04', left: 20.56176, top: 150.78623, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '05', left: 20.56176, top: 182.77118, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '06', left: 20.56176, top: 213.99459, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '07', left: 20.56176, top: 245.218, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '08', left: 20.56176, top: 276.44141, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '09', left: 20.56176, top: 308.42637, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '10', left: 20.56176, top: 340.41133, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '11', left: 20.56176, top: 370.87319, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '12', left: 20.56176, top: 401.33506, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '13', left: 20.56176, top: 433.32001, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '14', left: 20.56176, top: 463.78188, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },
  { code: '15', left: 20.56176, top: 495.00529, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 165.25561, prices: [{ left: 227.70243, width: 62.44682 }, { left: 313.7572, width: 62.44682 }], descMarginLeft: 57.87754 },

  // Pizza Calzone
  { code: '16', left: 20.56176, top: 563.54448, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 250.54883, prices: [{ left: 312.99565, width: 63.96991 }], descMarginLeft: 57.87754 },
  { code: '17', left: 20.56176, top: 607.71418, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 250.54883, prices: [{ left: 312.99565, width: 63.96991 }], descMarginLeft: 57.87754 },
  { code: '18', left: 20.56176, top: 651.88389, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 250.54883, prices: [{ left: 312.99565, width: 63.96991 }], descMarginLeft: 57.87754 },
  { code: '19', left: 20.56176, top: 683.86884, width: 377.72711, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 12.18475, dishLeft: 57.87754, dishWidth: 250.54883, prices: [{ left: 312.99565, width: 63.96991 }], descMarginLeft: 57.87754 },

  // Pasta - Spaghetti
  { code: '20', left: 568.11376, top: 25.13104, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },
  { code: '21', left: 568.11376, top: 57.11599, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },
  { code: '22', left: 568.11376, top: 87.57786, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },
  // Pasta - Rigatoni
  { code: '23', left: 834.65507, top: 175.91726, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 3.80773, dishLeft: 49.50053, dishWidth: 163.73252, prices: [{ left: 217.80233, width: 63.96991 }], descMarginLeft: 49.50053 },
  { code: '24', left: 834.65507, top: 207.14067, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 3.80773, dishLeft: 49.50053, dishWidth: 163.73252, prices: [{ left: 217.80233, width: 63.96991 }], descMarginLeft: 49.50053 },
  { code: '25', left: 834.65507, top: 236.84099, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 3.80773, dishLeft: 49.50053, dishWidth: 163.73252, prices: [{ left: 217.80233, width: 63.96991 }], descMarginLeft: 49.50053 },

  // Salate
  { code: '26', left: 568.11376, top: 342.69597, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },
  { code: '27', left: 568.11376, top: 374.68093, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },
  { code: '28', left: 568.11376, top: 431.79692, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },
  { code: '29', left: 568.11376, top: 477.48972, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },
  { code: '30', left: 568.11376, top: 520.89787, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },
  { code: '31', left: 568.11376, top: 581.06005, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 34.2696, dishWidth: 175.15572, prices: [{ left: 213.99459, width: 65.49301 }], descMarginLeft: 34.2696 },

  // Schnitzel
  { code: '32', left: 834.65507, top: 654.93007, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 43.40816, dishWidth: 174.39417, prices: [{ left: 222.37161, width: 60.92373 }], descMarginLeft: 43.40816 },
  { code: '33', left: 834.65507, top: 686.15348, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 43.40816, dishWidth: 174.39417, prices: [{ left: 222.37161, width: 60.92373 }], descMarginLeft: 43.40816 },
  { code: '34', left: 834.65507, top: 718.13844, width: 285.57997, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 43.40816, dishWidth: 174.39417, prices: [{ left: 222.37161, width: 60.92373 }], descMarginLeft: 43.40816 },
];

/** Page 2: Burger & Snacks / Indische Gerichte (both share the "menu-row" layout). */
export const PAGE2_ROWS: RowLayout[] = [
  { code: '35', left: 25.89258, top: 83.77013, width: 277.20296, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },
  { code: '35a', left: 25.89258, top: 115.75508, width: 277.20296, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },
  { code: '36', left: 25.89258, top: 146.97849, width: 277.20296, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },
  { code: '38', left: 25.89258, top: 167.54025, width: 277.20296, rowHeight: 15.23093, fontSize: 16.37325, gray: false, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },
  { code: '39', left: 25.89258, top: 185.05582, width: 277.20296, rowHeight: 15.23093, fontSize: 12.56552, gray: true, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },
  { code: '40', left: 25.89258, top: 216.27923, width: 277.20296, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },
  { code: '41', left: 25.89258, top: 248.26419, width: 277.20296, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },
  { code: '42', left: 25.89258, top: 279.4876, width: 277.20296, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },
  { code: '43', left: 25.89258, top: 324.41885, width: 277.20296, rowHeight: 15.23093, fontSize: 16.37325, gray: true, itemNoLeft: 1.52309, dishLeft: 36.55424, dishWidth: 179.725, prices: [{ left: 220.84851, width: 55.5929 }], descMarginLeft: 36.55424 },

  { code: '44', left: 262.73358, top: 377.72711, width: 277.20296, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 33.50805, dishWidth: 174.39417, prices: [{ left: 212.4715, width: 61.68527 }], descMarginLeft: 33.50805 },
  { code: '45', left: 262.73358, top: 422.65836, width: 277.20296, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 33.50805, dishWidth: 174.39417, prices: [{ left: 212.4715, width: 61.68527 }], descMarginLeft: 33.50805 },
  { code: '46', left: 262.73358, top: 452.35868, width: 277.20296, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 33.50805, dishWidth: 174.39417, prices: [{ left: 212.4715, width: 61.68527 }], descMarginLeft: 33.50805 },
  { code: '47', left: 262.73358, top: 496.52838, width: 277.20296, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 33.50805, dishWidth: 174.39417, prices: [{ left: 212.4715, width: 61.68527 }], descMarginLeft: 33.50805 },
  { code: '90', left: 262.73358, top: 541.45963, width: 277.20296, rowHeight: 15.23093, fontSize: 15.99248, gray: true, itemNoLeft: 1.52309, dishLeft: 33.50805, dishWidth: 174.39417, prices: [{ left: 212.4715, width: 61.68527 }], descMarginLeft: 33.50805 },
];

/** Drinks (page 2) use simple label/size/price text fields rather than the menu-row layout. */
export interface DrinkRowLayout {
  code: string;
  itemNo: { left: number; top: number };
  name: { left: number; top: number; fontSize: number };
  size: { left: number; top: number };
  price: { left: number; top: number };
  note?: { left: number; top: number };
}

export const PAGE2_DRINK_ROWS: DrinkRowLayout[] = [
  { code: '48', itemNo: { left: 25.13104, top: 604.668 }, name: { left: 56.35445, top: 605.42955, fontSize: 12.18475 }, size: { left: 169.06334, top: 622.94512 }, price: { left: 241.41027, top: 622.94512 } },
  { code: '49', itemNo: { left: 25.13104, top: 641.22224 }, name: { left: 56.35445, top: 641.22224, fontSize: 16.37325 }, size: { left: 169.06334, top: 641.22224 }, price: { left: 241.41027, top: 641.22224 } },
  { code: '50', itemNo: { left: 25.13104, top: 657.97626 }, name: { left: 56.35445, top: 657.97626, fontSize: 16.37325 }, size: { left: 169.06334, top: 657.97626 }, price: { left: 241.41027, top: 657.97626 } },
  { code: '51', itemNo: { left: 25.13104, top: 677.77647 }, name: { left: 56.35445, top: 677.77647, fontSize: 13.32707 }, size: { left: 169.06334, top: 677.77647 }, price: { left: 241.41027, top: 677.77647 }, note: { left: 102.04724, top: 682.34575 } },
  { code: '52', itemNo: { left: 25.13104, top: 693.0074 }, name: { left: 56.35445, top: 694.5305, fontSize: 11.11858 }, size: { left: 169.06334, top: 712.80762 }, price: { left: 241.41027, top: 712.80762 } },
  { code: '53', itemNo: { left: 25.13104, top: 730.32319 }, name: { left: 56.35445, top: 730.32319, fontSize: 16.37325 }, size: { left: 169.06334, top: 730.32319 }, price: { left: 241.41027, top: 730.32319 } },
];
