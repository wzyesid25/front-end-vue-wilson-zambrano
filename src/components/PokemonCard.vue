<template>
    <div class="card card_pk">
        <div class="card_pk__row">
            <span class="card_pk__name">{{ name }}</span>

            <button class="card_pk__favbtn" @click.stop="toggle()">
                <img :src="isFav ? '/icons/icon-star.svg' : '/icons/icon-star-disabled.svg'"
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
.card_pk {
    background: #fff;
    border: 1px solid #E8E8E8;
    border-radius: 10px;
    min-height: 60px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .04);
    transition: box-shadow .2s, transform .15s;
    cursor: pointer;
}

.card_pk:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, .1);
    transform: translateY(-2px);
}

.card_pk__row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;
}

.card_pk__name {
    font-family: Lato, sans-serif;
    font-weight: 500;
    font-size: 22px;
    /* Figma */
    line-height: 100%;
    color: #353535;
    text-transform: capitalize;
}

.card_pk__favbtn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid #E8E8E8;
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
    transform: scale(.96);
}

.card_pk__favbtn img {
    max-width: 100%;
    max-height: 100%;
}
</style>
