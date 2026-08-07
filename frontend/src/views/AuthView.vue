<script setup lang="ts">
import { ref } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

const store = useStore();
const router = useRouter();
const { t } = useI18n();

const mode = ref<'login' | 'register'>('login');
const email = ref('');
const password = ref('');
const submitting = ref(false);

const error = () => store.state.auth.error as string | null;

const submit = async () => {
  submitting.value = true;
  try {
    const action = mode.value === 'login' ? 'auth/login' : 'auth/register';
    await store.dispatch(action, { email: email.value, password: password.value });
    router.push('/orders');
  } catch {
    // error text is already surfaced via store.state.auth.error
  } finally {
    submitting.value = false;
  }
};

const switchMode = () => {
  mode.value = mode.value === 'login' ? 'register' : 'login';
};
</script>

<template>
  <div class="auth-view">
    <form class="auth-view__form" @submit.prevent="submit">
      <h1 class="auth-view__title">
        {{ mode === 'login' ? t('auth.loginTitle') : t('auth.registerTitle') }}
      </h1>

      <label class="form-label">{{ t('auth.email') }}</label>
      <input v-model="email" type="email" class="form-control" required autocomplete="email" />

      <label class="form-label mt-3">{{ t('auth.password') }}</label>
      <input
        v-model="password"
        type="password"
        class="form-control"
        required
        minlength="6"
        autocomplete="current-password"
      />

      <p v-if="error()" class="text-danger mt-3 mb-0">{{ error() }}</p>

      <button type="submit" class="btn btn-primary w-100 mt-4" :disabled="submitting">
        {{ mode === 'login' ? t('auth.loginButton') : t('auth.registerButton') }}
      </button>

      <button type="button" class="btn btn-link w-100 mt-2" @click="switchMode">
        {{ mode === 'login' ? t('auth.switchToRegister') : t('auth.switchToLogin') }}
      </button>
    </form>
  </div>
</template>
