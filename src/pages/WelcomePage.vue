<template>
    <div>
        <img class="welcome__img" src="@/assets/images/pikachu.png" alt="Pikachu" />
        <h1 class="welcome__title">Pokédex</h1>
        <p class="welcome__subtitle">Find your favorite Pokémon</p>
        <button class="btn-primary" @click="$router.push('/list')">Start</button>
    </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.welcome {
    display: grid;
    place-items: center;
    text-align: center;
    min-height: 70vh;
    gap: 16px;
}

.welcome__img {
    max-width: 320px;
    width: 80%;
    height: auto;
}

.welcome__title {
    margin: 0;
    font-size: 2rem;
}

.welcome__subtitle {
    margin: 0 0 16px;
    color: var(--color-text-muted);
}
</style>