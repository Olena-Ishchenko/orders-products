import dayjs from 'dayjs';
import 'dayjs/locale/uk';

export type DayjsLocale = 'uk' | 'en';

export const setDayjsLocale = (locale: DayjsLocale) => {
  dayjs.locale(locale);
};

export default dayjs;
