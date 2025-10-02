import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPinia } from 'pinia';
import { useFavoriteStore } from './store/favorites';
import router from './router';

const app = createApp(App);
const pinia = createPinia();
app.use(router);
useFavoriteStore(pinia).load();
app.mount("#app");