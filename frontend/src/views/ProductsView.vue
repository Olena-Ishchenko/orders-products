<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import type { ProductWithOrder } from '../types';
import ProductCard from '../components/ProductCard.vue';
import TypeFilterSelect from '../components/TypeFilterSelect.vue';
import DeleteConfirmModal from '../components/DeleteConfirmModal.vue';
import ProductsTypeChart from '../components/ProductsTypeChart.vue';
import IconChevron from '../components/icons/IconChevron.vue';

const store = useStore();
const router = useRouter();
const { t } = useI18n();

const products = computed<ProductWithOrder[]>(() => store.state.products.list);
const types = computed<string[]>(() => store.state.products.types);
const typeFilter = computed<string>(() => store.state.products.typeFilter);
const loading = computed<boolean>(() => store.state.products.loading);
const listError = computed<string | null>(() => store.state.products.listError);

const chartOpen = ref(false);
const toggleChart = () => {
  chartOpen.value = !chartOpen.value;
};

const pendingDeleteId = ref<number | null>(null);
const pendingDeleteProduct = computed(() =>
  products.value.find((product) => product.id === pendingDeleteId.value),
);
const deleteError = computed<string | null>(() => store.state.products.deleteError);

onMounted(async () => {
  await store.dispatch('products/fetchTypes');
  await store.dispatch('products/fetchProducts');
});

const onTypeChange = (type: string) => {
  store.dispatch('products/setTypeFilter', type);
};

const requestDelete = (id: number) => {
  if (!store.getters['auth/isAuthenticated']) {
    router.push('/login');
    return;
  }
  pendingDeleteId.value = id;
};

const cancelDelete = () => {
  pendingDeleteId.value = null;
  store.commit('products/SET_DELETE_ERROR', null);
};

const confirmDelete = async () => {
  if (pendingDeleteId.value !== null) {
    await store.dispatch('products/deleteProduct', pendingDeleteId.value);
    if (store.state.products.deleteError) {
      return;
    }
  }
  pendingDeleteId.value = null;
};
</script>

<template>
  <div class="products-view">
    <div class="products-view__toolbar">
      <h1 class="products-view__title">{{ t('products.title') }} / {{ products.length }}</h1>
      <div class="products-view__toolbar-controls">
        <TypeFilterSelect
          :types="types"
          :model-value="typeFilter"
          @update:model-value="onTypeChange"
        />
        <button
          type="button"
          class="products-view__chart-toggle"
          :class="{ 'products-view__chart-toggle--open': chartOpen }"
          :aria-expanded="chartOpen"
          @click="toggleChart"
        >
          {{ t('products.chartTitle') }}
          <IconChevron class="icon" />
        </button>
      </div>
    </div>

    <Transition name="products-chart-fade">
      <ProductsTypeChart v-if="chartOpen" :products="products" />
    </Transition>

    <p v-if="loading">{{ t('common.loading') }}</p>
    <p v-else-if="listError" class="text-danger">{{ listError }}</p>

    <div v-else class="products-table">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @delete="requestDelete"
      />
    </div>

    <DeleteConfirmModal
      v-if="pendingDeleteProduct"
      :question="t('orders.deleteProductQuestion')"
      :title="pendingDeleteProduct.title"
      :subtitle="`SN-${pendingDeleteProduct.serialNumber}`"
      :error="deleteError"
      @cancel="cancelDelete"
      @confirm="confirmDelete"
    />
  </div>
</template>
