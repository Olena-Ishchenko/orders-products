import { createApp } from 'vue';
import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/styles/main.css';
import App from './App.vue';
import router from './router';
import { store } from './store';
import { connectSocket } from './api/socket';
import { i18n } from './i18n';

createApp(App).use(store).use(router).use(i18n).mount('#app');

connectSocket();
