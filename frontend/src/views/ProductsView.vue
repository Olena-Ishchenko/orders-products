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

const store = useStore();
const router = useRouter();
const { t } = useI18n();

const products = computed<ProductWithOrder[]>(() => store.state.products.list);
const types = computed<string[]>(() => store.state.products.types);
const typeFilter = computed<string>(() => store.state.products.typeFilter);
const loading = computed<boolean>(() => store.state.products.loading);
const error = computed<string | null>(() => store.state.products.error);

const pendingDeleteId = ref<number | null>(null);
const pendingDeleteProduct = computed(() =>
  products.value.find((product) => product.id === pendingDeleteId.value),
);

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
};

const confirmDelete = async () => {
  if (pendingDeleteId.value !== null) {
    await store.dispatch('products/deleteProduct', pendingDeleteId.value);
  }
  pendingDeleteId.value = null;
};
</script>

<template>
  <div class="products-view">
    <div class="products-view__toolbar">
      <h1 class="products-view__title">{{ t('products.title') }} / {{ products.length }}</h1>
      <TypeFilterSelect
        :types="types"
        :model-value="typeFilter"
        @update:model-value="onTypeChange"
      />
    </div>

    <p v-if="loading">{{ t('common.loading') }}</p>
    <p v-else-if="error" class="text-danger">{{ error }}</p>

    <div v-else class="products-view__layout">
      <div class="products-table">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @delete="requestDelete"
        />
      </div>

      <ProductsTypeChart :products="products" />
    </div>

    <DeleteConfirmModal
      v-if="pendingDeleteProduct"
      :question="t('orders.deleteProductQuestion')"
      :title="pendingDeleteProduct.title"
      :subtitle="`SN-${pendingDeleteProduct.serialNumber}`"
      @cancel="cancelDelete"
      @confirm="confirmDelete"
    />
  </div>
</template>
