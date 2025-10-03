<template>
    <div class="globalloader_pk" role="status" aria-label="Loading">
        <img src="../../public/icons/loader-pokeball.svg" alt="Pokeball" />
    </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.globalloader_pk {
    position: fixed;
    inset: 0;
    z-index: 9999;
    background: rgba(0, 0, 0, 0.05);
    /* sutil; ajusta si no quieres dim */
    display: grid;
    place-items: center;
}

.globalloader_pk img {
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
