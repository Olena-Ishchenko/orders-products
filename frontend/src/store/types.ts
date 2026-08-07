import type { AuthUser, Order, ProductWithOrder } from '../types';

export interface RootState {
  orders: {
    list: Order[];
    loading: boolean;
    listError: string | null;
    deleteError: string | null;
    expandedId: number | null;
  };
  products: {
    list: ProductWithOrder[];
    types: string[];
    typeFilter: string;
    loading: boolean;
    listError: string | null;
    deleteError: string | null;
  };
  session: {
    activeCount: number | null;
  };
  auth: {
    token: string | null;
    user: AuthUser | null;
  };
}
