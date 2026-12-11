export interface WorkingHours {
  [dayIndex: string]: string[];
}

export interface DeliveryArea {
  postal_code: string;
  city: string;
  min_order_amount: number;
  delivery_charges: number;
}

export interface Product {
  _id?: string;
  code: string;
  name: string;
  description: string;
  additives: string;
  prices: number[];
  is_active: boolean;
  is_offered: boolean;
  sort_order: number;
}

export interface MenuCategory {
  _id: string;
  name: string;
  description: string;
  sizes: string[];
  unique_name: string;
  sort_order: number;
  products: Product[];
}

export interface AdditiveLegendEntry {
  kind: string;
  code: string;
  label: string;
}

export interface Shop {
  name: string;
  street: string;
  postal_code: string;
  city: string;
  telephone: string;
  minOrderAmount: number;
  minOrderError: string;
  working_hours: WorkingHours;
  delivery_areas: DeliveryArea[];
  foot_note: string;
  categories: MenuCategory[];
  additive_legend: AdditiveLegendEntry[];
}
