<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import IconList from './icons/IconList.vue';
import IconTrash from './icons/IconTrash.vue';

defineProps<{
  question: string;
  title: string;
  subtitle: string;
  error?: string | null;
}>();

const emit = defineEmits<{
  confirm: [];
  cancel: [];
}>();

const { t } = useI18n();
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

      <p v-if="error" class="modal-box__error text-danger">{{ error }}</p>

      <div class="modal-box__footer">
        <button type="button" class="modal-box__cancel" @click="emit('cancel')">
          {{ t('modal.cancel') }}
        </button>
        <button type="button" class="modal-box__confirm" @click="emit('confirm')">
          <IconTrash class="icon" />
          {{ t('modal.confirm') }}
        </button>
      </div>
    </div>
  </div>
</template>
