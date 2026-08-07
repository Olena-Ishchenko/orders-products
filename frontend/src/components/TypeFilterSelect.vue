<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useProductTypeLabel } from '../composables/useProductTypeLabel';

defineProps<{
  types: string[];
  modelValue: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const { t } = useI18n();
const typeLabel = useProductTypeLabel();
</script>

<template>
  <label class="d-flex align-items-center gap-2">
    <span class="text-muted">{{ t('products.typeLabel') }}</span>
    <select
      class="form-select type-filter"
      :value="modelValue"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">{{ t('products.allTypes') }}</option>
      <option v-for="type in types" :key="type" :value="type">{{ typeLabel(type) }}</option>
    </select>
  </label>
</template>
