<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';
import IconUser from './icons/IconUser.vue';

const store = useStore();

const isAuthenticated = computed<boolean>(() => store.getters['auth/isAuthenticated']);
const email = computed<string | null>(() => store.state.auth.user?.email ?? null);

const logout = () => {
  store.dispatch('auth/logout');
};
</script>

<template>
  <nav class="sidebar">
    <div class="sidebar__avatar">
      <IconUser class="icon" />
    </div>

    <div class="sidebar__account">
      <span v-if="isAuthenticated" class="sidebar__email" :title="email ?? ''">{{ email }}</span>
      <button v-if="isAuthenticated" type="button" class="sidebar__auth-link" @click="logout">
        Вийти
      </button>
      <router-link v-else to="/login" class="sidebar__auth-link">Увійти</router-link>
    </div>

    <div class="sidebar__nav">
      <router-link to="/orders" class="sidebar__link" active-class="sidebar__link--active">
        Приход
      </router-link>
      <span class="sidebar__link sidebar__link--disabled">Групи</span>
      <router-link to="/products" class="sidebar__link" active-class="sidebar__link--active">
        Продукти
      </router-link>
      <span class="sidebar__link sidebar__link--disabled">Користувачі</span>
      <span class="sidebar__link sidebar__link--disabled">Налаштування</span>
    </div>
  </nav>
</template>
