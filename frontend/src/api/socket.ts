import { io } from 'socket.io-client';
import { store } from '../store';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL as string;

export const connectSocket = () => {
  const socket = io(SOCKET_URL);

  socket.on('sessionCount', (count: number) => {
    store.commit('session/SET_ACTIVE_COUNT', count);
  });

  return socket;
};
