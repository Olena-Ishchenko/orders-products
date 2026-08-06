<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';
import dayjs from '../plugins/dayjs';
import { formatDayMonth, formatTime, formatWeekday } from '../utils/format';
import IconClock from './icons/IconClock.vue';

const store = useStore();
const { t } = useI18n();

const now = ref(dayjs());
let timer: ReturnType<typeof setInterval> | undefined;

onMounted(() => {
  timer = setInterval(() => {
    now.value = dayjs();
  }, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const weekday = computed(() => formatWeekday(now.value));
const dayMonth = computed(() => formatDayMonth(now.value));
const time = computed(() => formatTime(now.value));
const activeCount = computed<number | null>(() => store.state.session.activeCount);
</script>

<template>
  <div class="top-menu">
    <div class="top-menu__sessions">
      <span class="top-menu__sessions-dot"></span>
      <span>{{ activeCount ?? '—' }} {{ t('topMenu.online') }}</span>
    </div>
    <div class="top-menu__date">
      <div class="top-menu__weekday">{{ weekday }}</div>
      <div class="top-menu__day">
        <IconClock class="icon" />
        {{ dayMonth }} · {{ time }}
      </div>
    </div>
  </div>
</template>
