import type { Module } from 'vuex';
import type { RootState } from '../types';

interface SessionState {
  activeCount: number | null;
}

export const session: Module<SessionState, RootState> = {
  namespaced: true,
  state: () => ({
    activeCount: null,
  }),
  mutations: {
    SET_ACTIVE_COUNT(state, count: number) {
      state.activeCount = count;
    },
  },
};
