const AUTH_TOKEN_KEY = 'orders-products:token';
const AUTH_USER_KEY = 'orders-products:user';
const LOCALE_KEY = 'orders-products:locale';

export const tokenStorage = {
  get: () => localStorage.getItem(AUTH_TOKEN_KEY),
  set: (token: string) => localStorage.setItem(AUTH_TOKEN_KEY, token),
  clear: () => localStorage.removeItem(AUTH_TOKEN_KEY),
};

export const userStorage = {
  get: (): { id: number; email: string } | null => {
    const raw = localStorage.getItem(AUTH_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  },
  set: (user: { id: number; email: string }) =>
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user)),
  clear: () => localStorage.removeItem(AUTH_USER_KEY),
};

export const localeStorage = {
  get: () => localStorage.getItem(LOCALE_KEY),
  set: (locale: string) => localStorage.setItem(LOCALE_KEY, locale),
};
