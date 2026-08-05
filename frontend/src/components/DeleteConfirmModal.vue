<script setup lang="ts">
import IconList from './icons/IconList.vue';
import IconTrash from './icons/IconTrash.vue';

defineProps<{
  question: string;
  title: string;
  subtitle: string;
}>();

const emit = defineEmits<{
  confirm: [];
  cancel: [];
}>();
</script>

<template>
  <div class="modal-overlay" @click.self="emit('cancel')">
    <div class="modal-box">
      <button type="button" class="modal-box__close" @click="emit('cancel')">&times;</button>

      <p class="modal-box__question">{{ question }}</p>

      <div class="modal-box__preview">
        <span class="modal-box__preview-dot"></span>
        <div class="modal-box__preview-thumb">
          <IconList class="icon" />
        </div>
        <div>
          <span class="modal-box__preview-title">{{ title }}</span>
          <span class="modal-box__preview-serial">{{ subtitle }}</span>
        </div>
      </div>

      <div class="modal-box__footer">
        <button type="button" class="modal-box__cancel" @click="emit('cancel')">Відмінити</button>
        <button type="button" class="modal-box__confirm" @click="emit('confirm')">
          <IconTrash class="icon" />
          Видалити
        </button>
      </div>
    </div>
  </div>
</template>
