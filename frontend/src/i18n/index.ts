import { createI18n } from 'vue-i18n';
import uk from './locales/uk';
import en from './locales/en';
import { localeStorage } from '../utils/storage';
import { setDayjsLocale, type DayjsLocale } from '../plugins/dayjs';

export type AppLocale = 'uk' | 'en';

const savedLocale = localeStorage.get();
const initialLocale: AppLocale = savedLocale === 'en' ? 'en' : 'uk';

setDayjsLocale(initialLocale as DayjsLocale);

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'uk',
  messages: { uk, en },
});

export const setAppLocale = (locale: AppLocale) => {
  i18n.global.locale.value = locale;
  setDayjsLocale(locale);
  localeStorage.set(locale);
};
