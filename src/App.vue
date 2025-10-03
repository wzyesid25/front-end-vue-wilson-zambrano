<template>
  <RouterView />
  <Transition name="pfade" appear>
    <GlobalLoader v-if="ui.isLoading" />
  </Transition>
</template>


<script setup lang="ts">
import { useUiStore } from './store/ui';
import GlobalLoader from './ui/GlobalLoader.vue';
const ui = useUiStore();
</script>

<style scoped>

.pfade-leave-active {
  transition: opacity .28s ease;
}

.pfade-leave-to {
  opacity: 0;
}
</style>