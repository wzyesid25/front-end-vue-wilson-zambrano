<template>
    <section class="list_pk">
        <SearchBar v-model="q" placeholder="Search" />

        <div v-if="filtered.length === 0" class="card list_pk__msg">
            <h1 class="welcome_pk__title">Uh-oh!</h1>
            <p class="welcome_pk__subtitle">No favorites yet.</p>
        </div>

        <div v-else class="list_pk__grid">
            <PokemonCard v-for="name in filtered" :key="name" :name="name" />
        </div>

        <div class="list_pk__sentinel" />
        <BottomBar active="favorites" />
    </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import SearchBar from "@/components/SearchBar.vue";
import PokemonCard from "@/components/PokemonCard.vue";
import BottomBar from "@/components/BottomBar.vue";
import { useFavoriteStore } from "@/store/favorites";
import { useUiStore } from "@/store/ui";

const fav = useFavoriteStore();
const ui = useUiStore();
const q = ref("");

const filtered = computed(() => {
    const s = q.value.trim().toLowerCase();
    return s ? fav.favorites.filter(n => n.includes(s)) : fav.favorites;
});

onMounted(() => {
  ui.startLoading();
  ui.stopLoading(300);
});
</script>

<style scoped>
.welcome_pk__title {
    margin: 0;
    font-family: Lato, sans-serif;
    font-weight: 700;
    font-size: 26px;
    line-height: 100%;
}

.welcome_pk__subtitle {
    margin: 0;
    font-family: Lato, sans-serif;
    font-weight: 500;
    font-size: 18px;
    line-height: 150%;
    color: var(--color-text-muted, #5E5E5E);
    max-width: 48ch;
}

.list_pk {
    max-width: 570px;
    margin: 0 auto;
    display: grid;
    gap: 16px;
    padding: 24px 0 80px;
}
</style>
