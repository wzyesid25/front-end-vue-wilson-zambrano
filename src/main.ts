import { createApp } from 'vue'
import './styles/global.css'
import './styles/pokemon.css'
import App from './App.vue'
import { createPinia } from 'pinia';
import { useFavoriteStore } from './store/favorites';
import router from './router';

const app = createApp(App);
const pinia = createPinia();

app.use(router);

useFavoriteStore(pinia).load();
app.mount("#app");