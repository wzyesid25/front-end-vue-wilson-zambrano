<template>
    <section class="welcome_pk container">
        <div class="welcome_pk__hero">
            <img class="welcome_pk__img" :src="heroPikachu" alt="Pikachu" />
        </div>

        <h1 class="welcome_pk__title">Welcome to Pokédex</h1>
        <p class="welcome_pk__subtitle">
            The digital encyclopedia created by Professor Oak is an invaluable tool to Trainers in the Pokémon world.
        </p>

        <button class="welcome_pk__cta" @click="goList">Get started</button>
    </section>
</template>

<script setup lang="ts">
import heroPikachu from "@/assets/images/pikachu.png";
import { useUiStore } from "@/store/ui";
import { useRouter } from "vue-router";

const router = useRouter();
const ui = useUiStore();

async function goList() {
    ui.startLoading();
    await router.push("/list");
}
</script>

<style scoped>
/* ===== Layout general  ===== */
.welcome_pk {
    min-height: 100dvh;
    display: grid;
    justify-items: center;
    align-content: start;
    text-align: center;
    gap: 24px;
    padding: 70px 16px 24px;
}

.welcome_pk__hero {
    position: relative;
    width: 325px;
    height: 288px;
    display: grid;
    place-items: center;
}

.welcome_pk__hero::before {
    content: "";
    position: absolute;
    width: 206px;
    height: 206px;
    border-radius: 50%;
    background: url("@/assets/images/bg-pikachu.png") center/contain no-repeat;
    z-index: 0;
}

.welcome_pk__img {
    position: relative;
    z-index: 1;
    width: 303px;
    height: auto;
    transform: translate(9px, -21px);
}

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

.welcome_pk__cta {
    background: #F22539;
    color: #fff;
    width: 131px;
    height: 44px;
    border-radius: 60px;
    border: 0;
    padding: 11px 20px;
    font-family: Lato, sans-serif;
    font-weight: 600;
    font-size: 16px;
    cursor: pointer;
    transition: background-color .2s;
    margin-inline: auto;
}

.welcome_pk__cta:hover {
    background: #C00E20;
}

@media (min-width:1024px) {
    .welcome_pk {
        min-height: 700px;
        max-width: 1152px;
        margin-inline: auto;
        align-content: center;
        gap: 28px;
        padding: 0 24px;
    }

    .welcome_pk__hero {
        width: 460px;
        height: 380px;
    }

    .welcome_pk__hero::before {
        width: 280px;
        height: 280px;
    }

    .welcome_pk__img {
        width: 401px;
        transform: translateX(13px) translateY(-24px);
    }

    .welcome_pk__subtitle {
        max-width: 60ch;
    }
}
</style>
