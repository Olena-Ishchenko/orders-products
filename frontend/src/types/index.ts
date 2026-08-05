export type Currency = 'UAH' | 'USD';

export interface AuthUser {
  id: number;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface ProductPrice {
  id: number;
  value: number;
  currency: Currency;
  isDefault: boolean;
}

export interface Product {
  id: number;
  title: string;
  serialNumber: string;
  isNew: boolean;
  photo: string | null;
  type: string;
  specification: string | null;
  guaranteeStart: string;
  guaranteeEnd: string;
  createdAt: string;
  prices: ProductPrice[];
}

export interface ProductWithOrder extends Product {
  order: { id: number; title: string };
}

export type Totals = Record<Currency, number>;

export interface Order {
  id: number;
  title: string;
  description: string | null;
  createdAt: string;
  warehouseLat: number | null;
  warehouseLng: number | null;
  products: Product[];
  totals: Totals;
}
