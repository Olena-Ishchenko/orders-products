import { useI18n } from 'vue-i18n';

export const useProductTypeLabel = () => {
  const { t, te } = useI18n();
  const typeKey = (type: string) => `products.types.${type}`;
  return (type: string) => (te(typeKey(type)) ? t(typeKey(type)) : type);
};
