<template>
    <teleport to="body">
        <div class="toast_host">
                <div v-for="t in ui.toasts" :key="t.id" class="toast" :class="[`toast--${t.type}`]" role="status"
                    aria-live="polite">
                    <span class="toast__msg">{{ t.message }}</span>
                    <button class="toast__x" @click="ui.dismiss(t.id)" aria-label="Close">×</button>
                </div>
        </div>
    </teleport>
</template>

<script setup lang="ts">
import { useUiStore } from "@/store/ui";
const ui = useUiStore();
</script>

<style scoped>
.toast_host {
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    bottom: calc(80px + 12px);
    /* encima del BottomBar (80px) */
    z-index: 3000;
    display: grid;
    gap: 8px;
    width: min(92vw, 420px);
}

.toast {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    border-radius: 10px;
    padding: 10px 12px;
    color: #1F1F1F;
    background: #fff;
    box-shadow: 0 8px 20px rgba(0, 0, 0, .12), 0 1px 0 rgba(0, 0, 0, .04);
    border: 1px solid #E8E8E8;
    font-family: Lato, sans-serif;
    font-weight: 600;
    font-size: 14px;
}

.toast--success {
    border-color: #B7E4C7;
    background: #E7F7EE;
    color: #137B3F;
}

.toast--error {
    border-color: #F5C2C0;
    background: #FCE8E8;
    color: #B42318;
}

.toast--info {
    border-color: #BFD7FF;
    background: #EEF4FF;
    color: #1D4ED8;
}

.toast__x {
    border: 0;
    background: transparent;
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    color: inherit;
    opacity: .7;
}

.toast-enter-active,
.toast-leave-active {
    transition: all .25s ease;
}

.toast-enter-from,
.toast-leave-to {
    opacity: 0;
    transform: translateX(-50%) translateY(8px);
}
</style>
