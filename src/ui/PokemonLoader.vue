<template>
    <div class="loader_pk" role="status" aria-label="Loading">
        <img src="/icons/loader-pokeball.svg" alt="Pokeball" />
    </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.loader_pk {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
}

.loader_pk img {
    width: 64px;
    height: 64px;
    animation: spin 1.1s linear infinite;
}

@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}
</style>
