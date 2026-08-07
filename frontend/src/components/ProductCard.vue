<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { ProductWithOrder } from '../types';
import { formatDateShort, splitPrices } from '../utils/format';
import IconImage from './icons/IconImage.vue';
import IconTrash from './icons/IconTrash.vue';
import { useProductTypeLabel } from '../composables/useProductTypeLabel';

const props = defineProps<{
  product: ProductWithOrder;
}>();

const emit = defineEmits<{
  delete: [id: number];
}>();

const { t } = useI18n();
const typeLabel = useProductTypeLabel();
const prices = computed(() => splitPrices(props.product.prices));
</script>

<template>
  <div class="product-row">
    <span
      class="product-row__dot"
      :class="product.isNew ? 'product-row__dot--new' : 'product-row__dot--used'"
    ></span>
    <div class="product-row__thumb">
      <IconImage class="icon" />
    </div>
    <div class="product-row__info">
      <span class="product-row__title">{{ product.title }}</span>
      <span class="product-row__serial">SN-{{ product.serialNumber }}</span>
    </div>
    <div class="product-row__type">{{ typeLabel(product.type) }}</div>
    <div class="product-row__guarantee">
      {{ t('products.guaranteeFrom') }} {{ formatDateShort(product.guaranteeStart) }}<br />
      {{ t('products.guaranteeTo') }} {{ formatDateShort(product.guaranteeEnd) }}
    </div>
    <div class="product-row__condition">
      {{ product.isNew ? t('products.conditionNew') : t('products.conditionUsed') }}
    </div>
    <div class="product-row__prices">
      <div class="product-row__price-secondary">{{ prices.secondary }}</div>
      <div class="product-row__price-primary">{{ prices.primary }}</div>
    </div>
    <div class="product-row__order">{{ product.order.title }}</div>
    <button
      type="button"
      class="product-row__delete"
      :title="t('orders.deleteProductTitle')"
      @click.stop="emit('delete', product.id)"
    >
      <IconTrash class="icon" />
    </button>
  </div>
</template>
