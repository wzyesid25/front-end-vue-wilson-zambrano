<template>
    <div class="card card_pk">
        <div class="card_pk__row">
            <span class="card_pk__name">{{ name }}</span>

            <button class="card_pk__favbtn" @click.stop="toggle()">
                <img :src="isFav ? '../../public/icons/icon-star.svg' : '../../public/icons/icon-star-disabled.svg'"
                    :alt="isFav ? 'favorite' : 'mark favorite'" />
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useFavoriteStore } from "@/store/favorites";

const props = defineProps<{ name: string }>();
const fav = useFavoriteStore();

const isFav = computed(() => fav.isFav(props.name));
function toggle() { fav.toggle(props.name); }
</script>

<style scoped>
/* Card: 60px alto, bordes y sombra suaves */
.card_pk {
    background: #fff;
    border: 1px solid #E8E8E8;
    border-radius: 10px;
    min-height: 60px;
    /* ← Figma */
    display: flex;
    align-items: center;
    padding: 0 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .04);
}

/* Fila */
.card_pk__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
}

/* Tipografía exacta del nombre */
.card_pk__name {
    font-family: Lato, sans-serif;
    font-weight: 500;
    /* ← Figma */
    font-size: 22px;
    /* ← Figma */
    line-height: 100%;
    /* ← Figma */
    color: #353535;
    text-transform: capitalize;
}

/* Botón de favorito 44x44, circular, icono centrado */
.card_pk__favbtn {
    appearance: none;
    border: 1px solid #E8E8E8;
    width: 44px;
    height: 44px;
    /* ← Figma */
    border-radius: 50%;
    background: #F5F5F5;
    display: grid;
    place-items: center;
    cursor: pointer;
    padding: 0;
    transition: box-shadow .15s, transform .05s;
}

.card_pk__favbtn:hover {
    box-shadow: 0 2px 6px rgba(0, 0, 0, .08);
}

.card_pk__favbtn:active {
    transform: scale(.98);
}

.card_pk__favbtn img {
    width: 22px;
    height: 22px;
    display: block;
}

/* tamaño interno cómodo */
</style>
