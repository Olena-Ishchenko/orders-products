<script setup lang="ts">
import AppHeader from './components/AppHeader.vue';
import NavigationMenu from './components/NavigationMenu.vue';
</script>

<template>
  <div class="layout">
    <AppHeader />
    <div class="layout__body">
      <NavigationMenu />
      <main class="layout__content">
        <router-view v-slot="{ Component }">
          <Transition name="route-fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </router-view>
      </main>
    </div>
  </div>
</template>
