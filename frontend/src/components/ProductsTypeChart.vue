<script setup lang="ts">
import { computed } from 'vue';
import { Doughnut } from 'vue-chartjs';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useI18n } from 'vue-i18n';
import type { ProductWithOrder } from '../types';
import { useProductTypeLabel } from '../composables/useProductTypeLabel';

ChartJS.register(ArcElement, Tooltip, Legend);

const props = defineProps<{
  products: ProductWithOrder[];
}>();

const { t } = useI18n();
const typeLabel = useProductTypeLabel();

const COLORS = ['#8bc53f', '#2f6fed', '#e0526b', '#e0b23a', '#6b7fd7', '#4fb8af'];

const typeCounts = computed(() => {
  const counts = new Map<string, number>();
  for (const product of props.products) {
    counts.set(product.type, (counts.get(product.type) ?? 0) + 1);
  }
  return counts;
});

const chartData = computed(() => {
  const rawTypes = [...typeCounts.value.keys()];
  return {
    labels: rawTypes.map((type) => typeLabel(type)),
    datasets: [
      {
        data: rawTypes.map((type) => typeCounts.value.get(type) ?? 0),
        backgroundColor: rawTypes.map((_, i) => COLORS[i % COLORS.length]),
        borderWidth: 0,
      },
    ],
  };
});

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom' as const,
      labels: { boxWidth: 12, padding: 12 },
    },
  },
};
</script>

<template>
  <div class="products-chart">
    <h2 class="products-chart__title">{{ t('products.chartTitle') }}</h2>
    <div v-if="products.length" class="products-chart__canvas">
      <Doughnut :data="chartData" :options="chartOptions" />
    </div>
    <p v-else class="products-chart__empty">{{ t('products.chartEmpty') }}</p>
  </div>
</template>
