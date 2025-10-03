<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import SearchBar from "@/components/SearchBar.vue";
import PokemonCard from "@/components/PokemonCard.vue";
import BottomBar from "@/components/BottomBar.vue";
import { usePokemonListStore } from "@/store/pokemonList";
import { useUiStore } from "@/store/ui";
import PokemonLoader from "@/ui/PokemonLoader.vue";

const list = usePokemonListStore();
const ui = useUiStore();

const q = ref("");
const filtered = computed(() => {
    const s = q.value.trim().toLowerCase();
    return s ? list.items.filter(i => i.name.includes(s)) : list.items;
});

/* ----- Infinite scroll ----- */
const sentinelEl = ref<HTMLElement | null>(null);
let io: IntersectionObserver | null = null;

function setupObserver() {
    if (io) io.disconnect();
    io = new IntersectionObserver(async (entries) => {
        const e = entries[0];
        if (!e?.isIntersecting) return;
        if (!list.loading && list.next) {
            await list.fetchNextPage();
        }
    }, { root: null, rootMargin: "200px 0px", threshold: 0 });
    if (sentinelEl.value) io.observe(sentinelEl.value);
}

onMounted(async () => {
    ui.startLoading();
    const start = Date.now();
    try {
        if (!list.hydrated || list.items.length === 0) {
            await list.fetchNextPage();
        }
        setupObserver();
    } finally {
        const elapsed = Date.now() - start;
        const delay = Math.max(800 - elapsed, 0);
        setTimeout(() => ui.stopLoading(), delay);
    }
});

onUnmounted(() => { if (io) io.disconnect(); });
</script>

<template>
    <section class="list_pk">
        <SearchBar v-model="q" placeholder="Search" />

        <div v-if="list.loading && list.items.length === 0" class="list_pk__loading">
            <PokemonLoader />
        </div>

        <template v-else>
            <div v-if="filtered.length === 0" class="card list_pk__msg">
                <h1 class="welcome_pk__title">Uh-oh!</h1>
                <p class="welcome_pk__subtitle">
                    You look lost on your journey!.
                </p>

            </div>

            <div v-else class="list_pk__grid">
                <PokemonCard v-for="p in filtered" :key="p.name" :name="p.name" />
            </div>

            <!-- Loader de página siguiente / sentinel -->
            <div ref="sentinelEl" class="list_pk__sentinel">
                <PokemonLoader v-if="list.loading && list.items.length > 0" />
            </div>
        </template>

        <BottomBar active="all" />
    </section>
</template>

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

/* Columna de 570px centrada (Figma) */
.list_pk {
    max-width: 570px;
    /* ← Figma */
    margin: 0 auto;
    display: grid;
    gap: 16px;
    padding: 24px 0 80px;
    /* espacio para bottom bar */
}

.list_pk__loading {
    display: grid;
    place-items: center;
    min-height: 30vh;
}

.list_pk__grid {
    display: grid;
    gap: 12px;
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
