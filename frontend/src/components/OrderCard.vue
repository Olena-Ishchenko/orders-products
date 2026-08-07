<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import type { Order } from '../types';
import { formatDateLong, formatDateShort, splitTotals } from '../utils/format';
import IconList from './icons/IconList.vue';
import IconTrash from './icons/IconTrash.vue';

const props = defineProps<{
  order: Order;
  isExpanded: boolean;
  compact: boolean;
}>();

const emit = defineEmits<{
  select: [id: number];
  delete: [id: number];
}>();

const { t } = useI18n();
const totals = computed(() => splitTotals(props.order.totals));
</script>

<template>
  <article
    class="order-row"
    :class="{ 'order-row--active': isExpanded }"
    @click="emit('select', order.id)"
  >
    <div class="order-row__count">
      <IconList class="icon" />
      <span>
        <span class="order-row__count-number">{{ order.products.length }}</span>
        {{ t('orders.productsLabel') }}
      </span>
    </div>

    <div v-if="!compact" class="order-row__title">{{ order.title }}</div>

    <div class="order-row__dates">
      <div class="order-row__date-short">{{ formatDateShort(order.createdAt) }}</div>
      <div class="order-row__date-long">{{ formatDateLong(order.createdAt) }}</div>
    </div>

    <div v-if="!compact" class="order-row__totals">
      <div class="order-row__total-secondary">{{ totals.secondary }}</div>
      <div class="order-row__total-primary">{{ totals.primary }}</div>
    </div>

    <button
      v-if="!compact"
      type="button"
      class="order-row__delete"
      :title="t('orders.deleteOrderTitle')"
      @click.stop="emit('delete', order.id)"
    >
      <IconTrash class="icon" />
    </button>
  </article>
</template>
