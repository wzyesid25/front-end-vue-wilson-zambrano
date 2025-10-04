<template>
    <section class="list_pk">
        <SearchBar v-model="q" placeholder="Search" sticky :offset="16" />
        <div v-if="list.loading && list.items.length === 0" class="list_pk__loading">
            <PokemonLoader />
        </div>

        <template v-else>
            <div v-if="filtered.length === 0" class="card list_pk__empty">
                <h1 class="empty_pk__title">Uh-oh!</h1>
                <p class="empty_pk__desc">You look lost on your journey!</p>

                <button class="empty_pk__cta" @click="clearSearch">
                    Go back home
                </button>
            </div>

            <div v-else class="list_pk__grid">
                <div v-for="p in filtered" :key="p.name" @click="open(p.name)">
                    <PokemonCard :name="p.name" />
                </div>
            </div>
            <ModalPokemon v-if="selected" :name="selected" @close="close" />

            <div ref="sentinelEl" class="list_pk__sentinel">
                <PokemonLoader v-if="list.loading && list.items.length > 0" :size="56" />
            </div>
        </template>

        <BottomBar active="all" />
    </section>
</template>


<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import SearchBar from "@/components/SearchBar.vue";
import PokemonCard from "@/components/PokemonCard.vue";
import BottomBar from "@/components/BottomBar.vue";
import { usePokemonListStore } from "@/store/pokemonList";
import { useUiStore } from "@/store/ui";
import PokemonLoader from "@/ui/PokemonLoader.vue";
import ModalPokemon from "@/components/ModalPokemon.vue";

const list = usePokemonListStore();
const ui = useUiStore();

const q = ref("");
const filtered = computed(() => {
    const s = q.value.trim().toLowerCase();
    return s ? list.items.filter(i => i.name.includes(s)) : list.items;
});
function clearSearch() {
    q.value = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
}
const sentinelEl = ref<HTMLElement | null>(null);
let io: IntersectionObserver | null = null;
const selected = ref<string | null>(null);
function open(name: string) { selected.value = name; }
function close() { selected.value = null; }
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
    try {
        if (!list.hydrated || list.items.length === 0) {
            await list.fetchNextPage();
        }
        setupObserver();
    } finally {
        ui.stopLoading(600);
    }
});

onUnmounted(() => { if (io) io.disconnect(); });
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

.list_pk__empty {
    padding: 32px 16px;
    text-align: center;
    display: grid;
    gap: 16px;
    justify-items: center;
}

.empty_pk__title {
    margin: 0;
    font-family: Lato, sans-serif;
    font-weight: 700;
    font-size: 36px;
    line-height: 100%;
    color: #353535;
}

.empty_pk__desc {
    margin: 0;
    font-family: Lato, sans-serif;
    font-weight: 500;
    font-size: 20px;
    line-height: 150%;
    color: #5E5E5E;
}

.empty_pk__cta {
    width: 155px;
    height: 44px;
    border-radius: 60px;
    padding: 11px 20px;
    border: 0;
    background: #F22539;
    color: #fff;
    font-family: Lato, sans-serif;
    font-weight: 700;
    cursor: pointer;
    transition: background .2s ease;
}

.empty_pk__cta:hover {
    background: #C00E20;
}
</style>
