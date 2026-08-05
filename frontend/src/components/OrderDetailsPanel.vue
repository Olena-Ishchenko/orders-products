<script setup lang="ts">
import type { Order, Product } from '../types';
import IconImage from './icons/IconImage.vue';
import IconTrash from './icons/IconTrash.vue';

defineProps<{
  order: Order;
}>();

const emit = defineEmits<{
  close: [];
  'delete-product': [product: Product];
}>();
</script>

<template>
  <aside class="order-details">
    <button type="button" class="order-details__close" @click="emit('close')">&times;</button>

    <h2 class="order-details__title">{{ order.title }}</h2>
    <p v-if="order.description" class="order-details__description">{{ order.description }}</p>

    <ul class="order-details__products">
      <li v-for="product in order.products" :key="product.id" class="order-details__product">
        <span
          class="order-details__dot"
          :class="product.isNew ? 'order-details__dot--new' : 'order-details__dot--used'"
        ></span>
        <div class="order-details__thumb">
          <IconImage class="icon" />
        </div>
        <div class="order-details__info">
          <span class="order-details__product-title">{{ product.title }}</span>
          <span class="order-details__product-serial">SN-{{ product.serialNumber }}</span>
        </div>
        <span class="order-details__condition">{{ product.isNew ? 'Новий' : 'Б/У' }}</span>
        <button
          type="button"
          class="order-details__delete"
          title="Видалити продукт"
          @click="emit('delete-product', product)"
        >
          <IconTrash class="icon" />
        </button>
      </li>
    </ul>
  </aside>
</template>
