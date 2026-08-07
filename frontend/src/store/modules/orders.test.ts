import { describe, expect, it } from 'vitest';
import { orders } from './orders';
import type { Order } from '../../types';

const makeOrder = (id: number): Order => ({
  id,
  title: `Order ${id}`,
  description: null,
  createdAt: '2026-05-10T09:00:00Z',
  warehouseLat: null,
  warehouseLng: null,
  products: [],
  totals: { UAH: 0, USD: 0 },
});

interface TestState {
  list: Order[];
  loading: boolean;
  listError: string | null;
  deleteError: string | null;
  expandedId: number | null;
}

const makeState = (overrides: Partial<TestState> = {}): TestState => ({
  list: [],
  loading: false,
  listError: null,
  deleteError: null,
  expandedId: null,
  ...overrides,
});

const mutations = orders.mutations as unknown as {
  SET_ORDERS: (state: TestState, payload: Order[]) => void;
  REMOVE_ORDER: (state: TestState, payload: number) => void;
  SET_EXPANDED: (state: TestState, payload: number) => void;
  SET_DELETE_ERROR: (state: TestState, payload: string | null) => void;
};
const getters = orders.getters as unknown as {
  byId: (state: TestState) => (id: number) => Order | undefined;
  expandedOrder: (state: TestState) => Order | null;
};

describe('orders store mutations', () => {
  it('SET_ORDERS replaces the list', () => {
    const state = makeState();
    mutations.SET_ORDERS(state, [makeOrder(1), makeOrder(2)]);
    expect(state.list).toHaveLength(2);
  });

  it('REMOVE_ORDER drops the matching order and clears expandedId if it was expanded', () => {
    const state = makeState({ list: [makeOrder(1), makeOrder(2)], expandedId: 1 });
    mutations.REMOVE_ORDER(state, 1);
    expect(state.list.map((o: Order) => o.id)).toEqual([2]);
    expect(state.expandedId).toBeNull();
  });

  it('REMOVE_ORDER leaves expandedId untouched when a different order is removed', () => {
    const state = makeState({ list: [makeOrder(1), makeOrder(2)], expandedId: 2 });
    mutations.REMOVE_ORDER(state, 1);
    expect(state.expandedId).toBe(2);
  });

  it('SET_EXPANDED toggles: setting the same id again collapses it', () => {
    const state = makeState();
    mutations.SET_EXPANDED(state, 5);
    expect(state.expandedId).toBe(5);
    mutations.SET_EXPANDED(state, 5);
    expect(state.expandedId).toBeNull();
  });

  it('SET_DELETE_ERROR is independent from listError', () => {
    const state = makeState({ listError: 'failed to load' });
    mutations.SET_DELETE_ERROR(state, 'failed to delete');
    expect(state.deleteError).toBe('failed to delete');
    expect(state.listError).toBe('failed to load');
  });
});

describe('orders store getters', () => {
  it('expandedOrder returns the order matching expandedId', () => {
    const state = makeState({ list: [makeOrder(1), makeOrder(2)], expandedId: 2 });
    expect(getters.expandedOrder(state)).toMatchObject({ id: 2 });
  });

  it('expandedOrder returns null when nothing is expanded', () => {
    const state = makeState({ list: [makeOrder(1)] });
    expect(getters.expandedOrder(state)).toBeNull();
  });

  it('byId finds an order by its id', () => {
    const state = makeState({ list: [makeOrder(1), makeOrder(2)] });
    const byId = getters.byId(state) as (id: number) => Order | undefined;
    expect(byId(2)).toMatchObject({ id: 2 });
    expect(byId(99)).toBeUndefined();
  });
});
