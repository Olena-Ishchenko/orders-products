<script setup lang="ts">
import IconShield from './icons/IconShield.vue';
import TopMenu from './TopMenu.vue';
</script>

<template>
  <header class="app-header">
    <div class="app-header__brand">
      <IconShield class="icon" />
      <span>Orders &amp; Products</span>
    </div>
    <input class="form-control app-header__search" type="search" placeholder="Пошук" disabled />
    <div class="app-header__spacer"></div>
    <TopMenu />
  </header>
</template>
