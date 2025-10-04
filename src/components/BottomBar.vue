<template>
  <nav class="bbar_pk" role="navigation" aria-label="Bottom navigation">
    <div class="bbar_pk__inner">
      <button 
        class="bbar_pk__btn" 
        :class="{ 'is-active': active === 'all' }" 
        @click="go('all')"
      >
        <img src="/icons/icon-list.svg" alt="All Pokémon" />
        <span>All</span>
      </button>

      <button 
        class="bbar_pk__btn" 
        :class="{ 'is-active': active === 'favorites' }" 
        @click="go('favorites')"
      >
        <img src="/icons/icon-star-btn.svg" alt="Favorites" />
        <span>Favorites</span>
      </button>
    </div>
  </nav>
</template>


<script setup lang="ts">
import { useRouter } from "vue-router";

const props = defineProps<{ active: 'all' | 'favorites' }>();
const router = useRouter();

function go(tab: 'all' | 'favorites') {
  if (tab === props.active) return;
  router.push(tab === 'all' ? '/list' : '/favorites');
}
</script>

<style scoped>
.bbar_pk {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  height: 80px; 
  background: #fff;
  border-top: 1px solid #E8E8E8;
  box-shadow: 0 -2px 8px rgba(0,0,0,.04);
  z-index: 1000;

  display: flex;
  justify-content: center;
  align-items: center;

  padding-bottom: max(0px, env(safe-area-inset-bottom)); 
}

.bbar_pk__inner {
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 16px;
}

.bbar_pk__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  height: 44px; 
  border-radius: 60px;
  border: 0;
  cursor: pointer;

  background: #BFBFBF;
  color: #fff;
  font-weight: 700;

  transition: background .2s;
}

.bbar_pk__btn img {
  width: 16px; height: 16px;
  filter: brightness(0) invert(1);
}

.bbar_pk__btn.is-active {
  background: #F22539;
}

@media (max-width: 768px) {
  .bbar_pk__inner {
    max-width: 375px; 
  }
  .bbar_pk__btn {
    width: 150px;
  }
}

@media (min-width: 769px) {
  .bbar_pk__inner {
    max-width: 1152px;
  }
  .bbar_pk__btn {
    width: 275px;
  }
}
</style>
