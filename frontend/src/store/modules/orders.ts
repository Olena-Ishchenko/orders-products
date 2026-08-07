import type { Module } from 'vuex';
import { http } from '../../api/http';
import type { Order } from '../../types';
import type { RootState } from '../types';

interface OrdersState {
  list: Order[];
  loading: boolean;
  listError: string | null;
  deleteError: string | null;
  expandedId: number | null;
}

export const orders: Module<OrdersState, RootState> = {
  namespaced: true,
  state: () => ({
    list: [],
    loading: false,
    listError: null,
    deleteError: null,
    expandedId: null,
  }),
  mutations: {
    SET_LOADING(state, value: boolean) {
      state.loading = value;
    },
    SET_LIST_ERROR(state, value: string | null) {
      state.listError = value;
    },
    SET_DELETE_ERROR(state, value: string | null) {
      state.deleteError = value;
    },
    SET_ORDERS(state, orders: Order[]) {
      state.list = orders;
    },
    REMOVE_ORDER(state, id: number) {
      state.list = state.list.filter((order) => order.id !== id);
      if (state.expandedId === id) {
        state.expandedId = null;
      }
    },
    SET_EXPANDED(state, id: number | null) {
      state.expandedId = state.expandedId === id ? null : id;
    },
  },
  actions: {
    async fetchOrders({ commit }) {
      commit('SET_LOADING', true);
      commit('SET_LIST_ERROR', null);
      try {
        const orders = await http.get<Order[]>('/api/orders');
        commit('SET_ORDERS', orders);
      } catch (error) {
        commit('SET_LIST_ERROR', error instanceof Error ? error.message : 'Failed to load orders');
      } finally {
        commit('SET_LOADING', false);
      }
    },
    async deleteOrder({ commit, rootState }, id: number) {
      commit('SET_DELETE_ERROR', null);
      try {
        await http.delete(`/api/orders/${id}`, rootState.auth.token);
        commit('REMOVE_ORDER', id);
      } catch (error) {
        commit(
          'SET_DELETE_ERROR',
          error instanceof Error ? error.message : 'Failed to delete order',
        );
      }
    },
    toggleExpanded({ commit }, id: number) {
      commit('SET_EXPANDED', id);
    },
  },
  getters: {
    byId: (state) => (id: number) => state.list.find((order) => order.id === id),
    expandedOrder: (state) => state.list.find((order) => order.id === state.expandedId) || null,
  },
};
