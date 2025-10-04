<template>
    <div class="modal_pk__overlay" role="dialog" aria-modal="true" @click.self="close">
        <div class="modal_pk" ref="panel" :style="panelStyle">
            <div class="modal_pk__header">
                <img class="modal_pk__bg" :src="bg" alt="" />
                <button class="modal_pk__close" @click="close" aria-label="Close">
                    <img src="/icons/icon-close.svg" alt="close" />
                </button>

                <img v-if="artwork" class="modal_pk__sprite" :src="artwork" :alt="pokemon?.name || 'pokemon'" />
            </div>

            <div class="modal_pk__body" v-if="pokemon">
                <div class="row"><span class="label">Name:</span><span class="value text-cap">{{ pokemon.name }}</span>
                </div>
                <div class="row"><span class="label">Weight:</span><span class="value">{{ pokemon.weight }}</span></div>
                <div class="row"><span class="label">Height:</span><span class="value">{{ pokemon.height }}</span></div>
                <div class="row">
                    <span class="label">Types:</span>
                    <span class="value">{{ typesText }}</span>
                </div>

                <!-- Footer: Share + Fav -->
                <div class="modal_pk__footer">
                    <button class="btn-share" @click="share">Share to my friends</button>
                    <transition name="fade">
                        <span v-if="copied !== 'idle'" class="copy_msg"
                            :class="copied === 'ok' ? 'copy_msg--ok' : 'copy_msg--err'" role="status"
                            aria-live="polite">
                            {{ copied === 'ok' ? 'Attributes copied!' : 'Copy failed' }}
                        </span>
                    </transition>

                    <button class="fav-btn" :class="{ active: isFav }" @click="toggleFav" aria-label="Favorite">
                        <img :src="isFav ? '/icons/icon-star.svg' : '/icons/icon-star-disabled.svg'" alt="" />
                    </button>
                </div>
            </div>

            <div v-else class="modal_pk__loading">
                <PokemonLoader :size="64" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from "vue";
import { getPokemonByName } from "@/utils/pokemonService";
import { useFavoriteStore } from "@/store/favorites";
import { copyToClipboard } from "@/utils/copyToClipboard";
import bg from "@/assets/images/detail-bg.png";
import PokemonLoader from "@/ui/PokemonLoader.vue";
import type { PokemonDetails } from "@/types/pokemon";
import { useUiStore } from "@/store/ui";
const copied = ref<"idle" | "ok" | "err">("idle");
let copiedTimer: number | null = null;
const props = defineProps<{
    name: string;
    width?: number;
    height?: number;
}>();
const emit = defineEmits<{ (e: "close"): void }>();

const panel = ref<HTMLElement | null>(null);
const pokemon = ref<PokemonDetails | null>(null);
const fav = useFavoriteStore();

const isFav = computed(() => fav.isFav(props.name));
function toggleFav() { fav.toggle(props.name); }

const artwork = computed(() =>
    pokemon.value?.sprites?.other?.["official-artwork"]?.front_default || ""
);

const typesText = computed(() =>
    (pokemon.value?.types || [])
        .map(t => t.type.name)
        .join(", ")
);

const panelStyle = computed(() => ({
    "--w": (props.width ?? 570) + "px",
    "--h": (props.height ?? 506) + "px",
}));

async function load() {
    pokemon.value = await getPokemonByName(props.name);
}

function close() {
    emit("close");
}
const ui = useUiStore();
async function share() {
    if (!pokemon.value) return;
    const p = pokemon.value;
    const text = `${p.name}, weight:${p.weight}, height:${p.height}, types:${typesText.value}`;
    try {
        await copyToClipboard(text);
        ui.toast("Attributes copied!", "success", 2000);
    } catch {
        ui.toast("Copy failed", "error", 2500);
    }
}

function onKey(e: KeyboardEvent) {
    if (e.key === "Escape") close();
}
let prevOverflow = "";
onMounted(() => {
    document.addEventListener("keydown", onKey);

    const el = document.documentElement;     // mejor que body 
    prevOverflow = el.style.overflow || "";
    el.style.overflow = "hidden";

    load();
});
onUnmounted(() => {
    document.removeEventListener("keydown", onKey);

    const el = document.documentElement;
    el.style.overflow = prevOverflow || "";

    if (copiedTimer) clearTimeout(copiedTimer);
});
</script>


<style scoped>
.share_wrap {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.copy_msg {
    align-self: flex-start;
    font-family: Lato, sans-serif;
    font-size: 14px;
    font-weight: 600;
    padding: 6px 10px;
    border-radius: 10px;
}

.copy_msg--ok {
    background: #E7F7EE;
    color: #137B3F;
}

.copy_msg--err {
    background: #FCE8E8;
    color: #B42318;
}


.fade-enter-active,
.fade-leave-active {
    transition: opacity .25s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}

.modal_pk__overlay {
    position: fixed;
    inset: 0;
    z-index: 2000;
    background: rgba(0, 0, 0, .45);
    display: grid;
    place-items: center;
    padding: 16px;
    animation: fadeIn .25s ease both;
}

@keyframes fadeIn {
    from {
        opacity: 0
    }

    to {
        opacity: 1
    }
}

.modal_pk {
    width: min(100%, var(--w, 570px));
    max-width: 100%;
    height: auto;
    border-radius: 10px;
    background: #fff;
    overflow: hidden;
    box-shadow: 0 12px 30px rgba(0, 0, 0, .15);
}

.modal_pk__header {
    position: relative;
    width: 100%;
    height: 220px;
    /* Figma */
    overflow: hidden;
}

.modal_pk__bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.modal_pk__sprite {
    position: absolute;
    left: 50%;
    bottom: 6px;
    transform: translateX(-50%);
    max-height: 85%;
    object-fit: contain;
    filter: drop-shadow(0 3px 8px rgba(0, 0, 0, .25));
}

.modal_pk__close {
    position: absolute;
    right: 15px;
    top: 15px;
    width: 26px;
    height: 26px;
    border: 0;
    background: transparent;
    /* 👈 sin fondo */
    padding: 0;
    cursor: pointer;
}

.modal_pk__close img {
    width: 100%;
    height: 100%;
    display: block;
}

.modal_pk__body {
    padding: 16px 20px 16px;
}

.row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 50px;
    border-bottom: 1px solid #E8E8E8;
    font-family: Lato, sans-serif;
}

.row:last-child {
    border-bottom: 0;
}

.label {
    color: #5E5E5E;
}

.value {
    color: #353535;
    font-weight: 600;
}

.text-cap {
    text-transform: capitalize;
}

.modal_pk__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 8px;
}

.btn-share {
    width: 195px;
    height: 44px;
    border-radius: 60px;
    padding: 11px 20px;
    background: #F22539;
    color: #fff;
    border: 0;
    cursor: pointer;
    font-family: Lato, sans-serif;
    font-weight: 700;
}

.btn-share:hover {
    background: #C00E20;
}

.fav-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    border: 1px solid #E8E8E8;
    background: #F5F5F5;
    display: grid;
    place-items: center;
    cursor: pointer;
}

.fav-btn img {
    min-width: 100%;
    min-height: 100%;
}

.fav-btn.active {
    background: #FFF7E0;
}


@media (max-width: 768px) {
    .modal_pk {
        width: 315px;
    }

    .modal_pk__header {
        height: 200px;
    }

    .btn-share {
        width: 195px;
    }

}
</style>
