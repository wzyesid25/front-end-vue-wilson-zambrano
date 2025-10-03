<template>
    <div class="overlay_pk">
        <PokemonLoader :size="88" :speed="900" />
    </div>
</template>

<script setup lang="ts">
import PokemonLoader from './PokemonLoader.vue';

</script>

<style scoped>
.overlay_pk {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: #fff;
    display: grid;
    place-items: center;
}
</style>
