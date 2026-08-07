import { createStore } from 'vuex';
import { orders } from './modules/orders';
import { products } from './modules/products';
import { session } from './modules/session';
import { auth } from './modules/auth';

export const store = createStore({
  modules: { orders, products, session, auth },
});
