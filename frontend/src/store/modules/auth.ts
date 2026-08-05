import type { Module } from 'vuex';
import { http } from '../../api/http';
import { tokenStorage, userStorage } from '../../utils/storage';
import type { AuthResponse, AuthUser } from '../../types';
import type { RootState } from '../types';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  error: string | null;
}

export const auth: Module<AuthState, RootState> = {
  namespaced: true,
  state: () => ({
    token: tokenStorage.get(),
    user: userStorage.get(),
    error: null,
  }),
  mutations: {
    SET_SESSION(state, payload: AuthResponse) {
      state.token = payload.token;
      state.user = payload.user;
      tokenStorage.set(payload.token);
      userStorage.set(payload.user);
    },
    SET_ERROR(state, value: string | null) {
      state.error = value;
    },
    LOGOUT(state) {
      state.token = null;
      state.user = null;
      tokenStorage.clear();
      userStorage.clear();
    },
  },
  actions: {
    async register({ commit }, payload: { email: string; password: string }) {
      commit('SET_ERROR', null);
      try {
        const response = await http.post<AuthResponse>('/api/auth/register', payload);
        commit('SET_SESSION', response);
      } catch (error) {
        commit('SET_ERROR', error instanceof Error ? error.message : 'Registration failed');
        throw error;
      }
    },
    async login({ commit }, payload: { email: string; password: string }) {
      commit('SET_ERROR', null);
      try {
        const response = await http.post<AuthResponse>('/api/auth/login', payload);
        commit('SET_SESSION', response);
      } catch (error) {
        commit('SET_ERROR', error instanceof Error ? error.message : 'Login failed');
        throw error;
      }
    },
    logout({ commit }) {
      commit('LOGOUT');
    },
  },
  getters: {
    isAuthenticated: (state) => Boolean(state.token),
  },
};
