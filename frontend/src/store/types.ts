import type { AuthUser, Order, ProductWithOrder } from '../types';

export interface RootState {
  orders: {
    list: Order[];
    loading: boolean;
    error: string | null;
    expandedId: number | null;
  };
  products: {
    list: ProductWithOrder[];
    types: string[];
    typeFilter: string;
    loading: boolean;
    error: string | null;
  };
  session: {
    activeCount: number | null;
  };
  auth: {
    token: string | null;
    user: AuthUser | null;
  };
}
