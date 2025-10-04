<template>
    <div class="search_pk" :class="{ 'search_pk--sticky': sticky }"
        :style="sticky ? { position: 'sticky', top: `${offset || 0}px`, zIndex: 50 } : {}">
        <img src="/icons/icon-search.svg" alt="" class="search_pk__icon" />
        <input class="search_pk__input" type="search" :placeholder="placeholder || 'Search'" v-model="model" />
    </div>
</template>


<script setup lang="ts">
import { computed } from "vue";
const props = defineProps<{ modelValue: string; placeholder?: string; sticky?: boolean; offset?: number }>();
const emit = defineEmits<{ (e: "update:modelValue", v: string): void }>();

const model = computed({
    get: () => props.modelValue,
    set: v => emit("update:modelValue", v),
});
</script>


<style scoped>
.search_pk {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #fff;
    border: 1px solid #E8E8E8;
    border-radius: 8px;
    padding: 10px 14px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, .03);
}

.search_pk__icon {
    width: 18px;
    height: 18px;
    opacity: .7;
}

.search_pk__input {
    border: 0;
    outline: 0;
    background: transparent;
    width: 100%;
    font-family: "Montserrat", "Lato", sans-serif;
    font-weight: 500;
    font-size: 16px;
    color: var(--color-text, #353535);
}

.search_pk__input::placeholder {
    color: var(--color-text-muted, #5E5E5E);
}
</style>