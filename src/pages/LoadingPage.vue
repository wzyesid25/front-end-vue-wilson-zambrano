<template>
    <section class="loading_pk">
        <PokeLoader />
    </section>
</template>

<script setup lang="ts">
import { usePokemonListStore } from "@/store/pokemonList";
import { onMounted } from "vue";
import { useRouter } from "vue-router";
const router = useRouter();
const list = usePokemonListStore();

onMounted(async () => {
    if (!list.hydrated || list.items.length === 0) {
        await list.fetchNextPage();   // prefetch 1ª página
    }
    router.replace("/list");
});
</script>

<style scoped>
.loading_pk {
    min-height: 100dvh;
    display: grid;
    place-items: center;
}
</style>
