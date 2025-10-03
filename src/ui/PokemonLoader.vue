<template>
    <div class="loader_pk" role="status" aria-label="Loading" :style="{
        '--size': size + 'px',
        '--speed': speed + 'ms',
        '--primary': primary
    }">
        <!-- sombra "de suelo" -->
        <span class="loader_pk__shadow" aria-hidden="true" />
    </div>
</template>

<script setup lang="ts">
withDefaults(
    defineProps<{
        size?: number;  
        speed?: number;  
        primary?: string;
    }>(),
    { size: 88, speed: 900, primary: '#F22539' }
);
</script>

<style scoped>
.loader_pk {
    position: relative;
    width: var(--size);
    height: var(--size);
    display: grid;
    place-items: center;
    filter: drop-shadow(0 3px 8px rgba(0, 0, 0, .18));
    animation:
        bob 1600ms ease-in-out infinite,
        rock 1800ms ease-in-out infinite;
    will-change: transform, filter;
}

/* Pokébola */
.loader_pk::before {
    content: "";
    position: absolute;
    inset: 0;
    background: url("/icons/loader-pokeball.svg") center/contain no-repeat;
}

/* Botón central */
.loader_pk::after {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: calc(var(--size) * 0.24);
    height: calc(var(--size) * 0.24);
    border-radius: 50%;
    background: #fff;
    border: calc(var(--size) * 0.03) solid #D9D9D9;
    box-shadow:
        0 0 0 0 rgba(242, 37, 57, 0.0),
        inset 0 0 0 0 rgba(255, 255, 255, 0.0);
    animation:
        blink var(--speed) steps(2, end) infinite,
        pulse calc(var(--speed) * 1.8) ease-in-out infinite;
}

.loader_pk__shadow {
    position: absolute;
    left: 50%;
    bottom: -6%;
    transform: translateX(-50%);
    width: 60%;
    height: 10%;
    background: radial-gradient(50% 60% at 50% 50%, rgba(0, 0, 0, .2), rgba(0, 0, 0, 0));
    border-radius: 50%;
    filter: blur(2px);
    animation: shadowWobble 1600ms ease-in-out infinite;
}

@keyframes bob {

    0%,
    100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-4px);
    }
}

@keyframes rock {

    0%,
    100% {
        transform: rotate(0deg);
    }

    25% {
        transform: rotate(6deg);
    }

    75% {
        transform: rotate(-6deg);
    }
}

@keyframes shadowWobble {

    0%,
    100% {
        transform: translateX(-50%) scale(1);
        opacity: .18;
    }

    50% {
        transform: translateX(-50%) scale(0.85);
        opacity: .10;
    }
}

@keyframes blink {

    0%,
    35% {
        background: #fff;
        border-color: #D9D9D9;
    }

    50%,
    85% {
        background: var(--primary);
        border-color: var(--primary);
    }

    100% {
        background: #fff;
        border-color: #D9D9D9;
    }
}

@keyframes pulse {
    0% {
        box-shadow: 0 0 0 0 rgba(242, 37, 57, 0.0), inset 0 0 0 0 rgba(255, 255, 255, 0.0);
    }

    40% {
        box-shadow: 0 0 0 calc(var(--size)*0.18) rgba(242, 37, 57, 0.18), inset 0 0 0 calc(var(--size)*0.04) rgba(255, 255, 255, 0.35);
    }

    100% {
        box-shadow: 0 0 0 calc(var(--size)*0.28) rgba(242, 37, 57, 0.00), inset 0 0 0 0 rgba(255, 255, 255, 0.0);
    }
}
</style>
