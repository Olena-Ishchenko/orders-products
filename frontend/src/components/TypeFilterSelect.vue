<script setup lang="ts">
defineProps<{
  types: string[];
  modelValue: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>

<template>
  <label class="d-flex align-items-center gap-2">
    <span class="text-muted">Тип:</span>
    <select
      class="form-select type-filter"
      :value="modelValue"
      @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option value="">Усі типи</option>
      <option v-for="type in types" :key="type" :value="type">{{ type }}</option>
    </select>
  </label>
</template>
