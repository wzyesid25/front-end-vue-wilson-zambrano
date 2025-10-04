<template>
    <section class="list_pk">
        <SearchBar v-model="q" placeholder="Search" sticky :offset="16" />

        <div v-if="filtered.length === 0" class="card list_pk__msg">
            <h1 class="welcome_pk__title">Uh-oh!</h1>
            <p class="welcome_pk__subtitle">No favorites yet.</p>
        </div>

        <div v-else class="list_pk__grid">
            <div v-for="name in filtered" :key="name" @click="open(name)">
                <PokemonCard :name="name" />
            </div>
        </div>

        <ModalPokemon v-if="selected" :name="selected" @close="close" />

        <div class="list_pk__sentinel" />
        <BottomBar active="favorites" />
    </section>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import SearchBar from "@/components/SearchBar.vue";
import PokemonCard from "@/components/PokemonCard.vue";
import BottomBar from "@/components/BottomBar.vue";
import ModalPokemon from "@/components/ModalPokemon.vue";
import { useFavoriteStore } from "@/store/favorites";

const fav = useFavoriteStore();

const q = ref("");
const filtered = computed(() => {
    const s = q.value.trim().toLowerCase();
    return s ? fav.favorites.filter(n => n.toLowerCase().includes(s)) : fav.favorites;
});

const selected = ref<string | null>(null);
function open(name: string) { selected.value = name; }
function close() { selected.value = null; }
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
    width: 100%;
    margin-inline: auto;
    display: grid;
    gap: 16px;
    padding: 24px 0 96px;
}

@media (max-width:768px) {
    .list_pk {
        max-width: 375px;
        padding-left: 30px;
        padding-right: 30px;
    }

    .list_pk__grid {
        display: grid;
        gap: 12px;
    }
}

@media (min-width:769px) {
    .list_pk {
        max-width: 570px;
        padding-left: 0;
        padding-right: 0;
    }

    .list_pk__grid {
        display: grid;
        gap: 12px;
    }
}

.list_pk__msg {
    padding: 16px;
    text-align: center;
}

.list_pk__sentinel {
    display: grid;
    place-items: center;
    padding: 8px 0;
}
</style>
