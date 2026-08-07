<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from 'vuex';
import { useI18n } from 'vue-i18n';
import IconUser from './icons/IconUser.vue';
import { setAppLocale, type AppLocale } from '../i18n';

const store = useStore();
const { t, locale } = useI18n();

const isAuthenticated = computed<boolean>(() => store.getters['auth/isAuthenticated']);
const email = computed<string | null>(() => store.state.auth.user?.email ?? null);

const logout = () => {
  store.dispatch('auth/logout');
};

const otherLocale = computed<AppLocale>(() => (locale.value === 'uk' ? 'en' : 'uk'));

const switchLocale = () => {
  setAppLocale(otherLocale.value);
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
        {{ t('nav.logout') }}
      </button>
      <router-link v-else to="/login" class="sidebar__auth-link">{{ t('nav.login') }}</router-link>
      <button type="button" class="sidebar__auth-link" @click="switchLocale">
        {{ otherLocale.toUpperCase() }}
      </button>
    </div>

    <div class="sidebar__nav">
      <router-link to="/orders" class="sidebar__link" active-class="sidebar__link--active">
        {{ t('nav.orders') }}
      </router-link>
      <span class="sidebar__link sidebar__link--disabled">{{ t('nav.groups') }}</span>
      <router-link to="/products" class="sidebar__link" active-class="sidebar__link--active">
        {{ t('nav.products') }}
      </router-link>
      <span class="sidebar__link sidebar__link--disabled">{{ t('nav.users') }}</span>
      <span class="sidebar__link sidebar__link--disabled">{{ t('nav.settings') }}</span>
    </div>
  </nav>
</template>
