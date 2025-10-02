import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPinia } from 'pinia';
import { useFavoriteStore } from './store/favorites';

const app = createApp(App);
const pinia = createPinia();

useFavoriteStore(pinia).load();
app.mount("#app");