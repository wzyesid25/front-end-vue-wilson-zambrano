<template>
    <section class="fav_pk container">
        <SearchBar v-model="q" placeholder="Search" />

        <div v-if="filtered.length === 0" class="card fav_pk__msg">No favorites yet</div>

        <div v-else class="fav_pk__grid">
            <PokemonCard v-for="name in filtered" :key="name" :name="name" />
        </div>

        <BottomBar active="favorites" />
    </section>
</template>

<script setup lang="ts">
import PokemonCard from "@/components/PokemonCard.vue";
import SearchBar from "@/components/SearchBar.vue";
import { ref, computed } from "vue";
import BottomBar from "@/components/BottomBar.vue";
import { useFavoriteStore } from "@/store/favorites";


const fav = useFavoriteStore();
const q = ref("");

const filtered = computed(() => {
    const s = q.value.trim().toLowerCase();
    return s ? fav.favorites.filter(n => n.includes(s)) : fav.favorites;
});
</script>

<style scoped>
.fav_pk {
    display: grid;
    gap: 16px;
    padding: 24px 0 8px;
}

.fav_pk__grid {
    display: grid;
    gap: 10px;
}

.fav_pk__msg {
    padding: 16px;
    text-align: center;
}
</style>
