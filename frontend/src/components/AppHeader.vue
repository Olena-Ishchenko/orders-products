<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import IconShield from './icons/IconShield.vue';
import TopMenu from './TopMenu.vue';

const { t } = useI18n();
</script>

<template>
  <header class="app-header">
    <div class="app-header__brand">
      <IconShield class="icon" />
      <span>Orders &amp; Products</span>
    </div>
    <input
      class="form-control app-header__search"
      type="search"
      :placeholder="t('header.search')"
      disabled
    />
    <div class="app-header__spacer"></div>
    <TopMenu />
  </header>
</template>
