<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import type { Order, Product } from '../types';
import OrderCard from '../components/OrderCard.vue';
import OrderDetailsPanel from '../components/OrderDetailsPanel.vue';
import DeleteConfirmModal from '../components/DeleteConfirmModal.vue';

const store = useStore();
const router = useRouter();
const { t } = useI18n();

const orders = computed<Order[]>(() => store.state.orders.list);
const loading = computed<boolean>(() => store.state.orders.loading);
const listError = computed<string | null>(() => store.state.orders.listError);
const expandedOrder = computed<Order | null>(() => store.getters['orders/expandedOrder']);

const pendingDeleteOrderId = ref<number | null>(null);
const pendingDeleteOrder = computed(() =>
  orders.value.find((order) => order.id === pendingDeleteOrderId.value),
);
const deleteOrderError = computed<string | null>(() => store.state.orders.deleteError);

const pendingDeleteProduct = ref<Product | null>(null);
const deleteProductError = computed<string | null>(() => store.state.products.deleteError);

onMounted(() => {
  store.dispatch('orders/fetchOrders');
});

const selectOrder = (id: number) => {
  store.dispatch('orders/toggleExpanded', id);
};

const closeDetails = () => {
  store.commit('orders/SET_EXPANDED', null);
};

const requestDeleteOrder = (id: number) => {
  if (!store.getters['auth/isAuthenticated']) {
    router.push('/login');
    return;
  }
  pendingDeleteOrderId.value = id;
};

const cancelDeleteOrder = () => {
  pendingDeleteOrderId.value = null;
  store.commit('orders/SET_DELETE_ERROR', null);
};

const confirmDeleteOrder = async () => {
  if (pendingDeleteOrderId.value !== null) {
    await store.dispatch('orders/deleteOrder', pendingDeleteOrderId.value);
    if (store.state.orders.deleteError) {
      return;
    }
  }
  pendingDeleteOrderId.value = null;
};

const requestDeleteProduct = (product: Product) => {
  if (!store.getters['auth/isAuthenticated']) {
    router.push('/login');
    return;
  }
  pendingDeleteProduct.value = product;
};

const cancelDeleteProduct = () => {
  pendingDeleteProduct.value = null;
  store.commit('products/SET_DELETE_ERROR', null);
};

const confirmDeleteProduct = async () => {
  if (pendingDeleteProduct.value) {
    await store.dispatch('products/deleteProduct', pendingDeleteProduct.value.id);
    if (store.state.products.deleteError) {
      return;
    }
    await store.dispatch('orders/fetchOrders');
  }
  pendingDeleteProduct.value = null;
};
</script>

<template>
  <div class="orders-view">
    <h1 class="orders-view__title">{{ t('orders.title') }} / {{ orders.length }}</h1>

    <p v-if="loading">{{ t('common.loading') }}</p>
    <p v-else-if="listError" class="text-danger">{{ listError }}</p>

    <div v-else class="orders-view__layout">
      <div class="orders-view__list" :class="{ 'orders-view__list--compact': expandedOrder }">
        <OrderCard
          v-for="order in orders"
          :key="order.id"
          :order="order"
          :is-expanded="expandedOrder?.id === order.id"
          :compact="Boolean(expandedOrder)"
          @select="selectOrder"
          @delete="requestDeleteOrder"
        />
      </div>

      <Transition name="route-fade">
        <OrderDetailsPanel
          v-if="expandedOrder"
          :order="expandedOrder"
          @close="closeDetails"
          @delete-product="requestDeleteProduct"
        />
      </Transition>
    </div>

    <DeleteConfirmModal
      v-if="pendingDeleteOrder"
      :question="t('orders.deleteOrderQuestion')"
      :title="pendingDeleteOrder.title"
      :subtitle="t('orders.productsCount', { count: pendingDeleteOrder.products.length })"
      :error="deleteOrderError"
      @cancel="cancelDeleteOrder"
      @confirm="confirmDeleteOrder"
    />

    <DeleteConfirmModal
      v-if="pendingDeleteProduct"
      :question="t('orders.deleteProductQuestion')"
      :title="pendingDeleteProduct.title"
      :subtitle="`SN-${pendingDeleteProduct.serialNumber}`"
      :error="deleteProductError"
      @cancel="cancelDeleteProduct"
      @confirm="confirmDeleteProduct"
    />
  </div>
</template>
