import type { Module } from 'vuex';
import { http } from '../../api/http';
import type { ProductWithOrder } from '../../types';
import type { RootState } from '../types';

interface ProductsState {
  list: ProductWithOrder[];
  types: string[];
  typeFilter: string;
  loading: boolean;
  listError: string | null;
  deleteError: string | null;
}

export const products: Module<ProductsState, RootState> = {
  namespaced: true,
  state: () => ({
    list: [],
    types: [],
    typeFilter: '',
    loading: false,
    listError: null,
    deleteError: null,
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
    SET_PRODUCTS(state, products: ProductWithOrder[]) {
      state.list = products;
    },
    SET_TYPES(state, types: string[]) {
      state.types = types;
    },
    SET_TYPE_FILTER(state, type: string) {
      state.typeFilter = type;
    },
    REMOVE_PRODUCT(state, id: number) {
      state.list = state.list.filter((product) => product.id !== id);
    },
  },
  actions: {
    async fetchTypes({ commit }) {
      try {
        const types = await http.get<string[]>('/api/products/types');
        commit('SET_TYPES', types);
      } catch (error) {
        commit('SET_LIST_ERROR', error instanceof Error ? error.message : 'Failed to load types');
      }
    },
    async deleteProduct({ commit, rootState }, id: number) {
      commit('SET_DELETE_ERROR', null);
      try {
        await http.delete(`/api/products/${id}`, rootState.auth.token);
        commit('REMOVE_PRODUCT', id);
      } catch (error) {
        commit(
          'SET_DELETE_ERROR',
          error instanceof Error ? error.message : 'Failed to delete product',
        );
      }
    },
    async fetchProducts({ commit, state }) {
      commit('SET_LOADING', true);
      commit('SET_LIST_ERROR', null);
      try {
        const query = state.typeFilter ? `?type=${encodeURIComponent(state.typeFilter)}` : '';
        const products = await http.get<ProductWithOrder[]>(`/api/products${query}`);
        commit('SET_PRODUCTS', products);
      } catch (error) {
        commit(
          'SET_LIST_ERROR',
          error instanceof Error ? error.message : 'Failed to load products',
        );
      } finally {
        commit('SET_LOADING', false);
      }
    },
    async setTypeFilter({ commit, dispatch }, type: string) {
      commit('SET_TYPE_FILTER', type);
      await dispatch('fetchProducts');
    },
  },
};
