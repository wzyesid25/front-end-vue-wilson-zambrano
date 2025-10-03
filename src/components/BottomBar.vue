<template>
    <nav class="bbar_pk">
        <button class="bbar_pk__btn" :class="{ 'is-active': active === 'all' }" @click="go('all')">
            <img src="../../public/icons/icon-list.svg" alt="" />
            <span>All</span>
        </button>

        <button class="bbar_pk__btn" :class="{ 'is-active': active === 'favorites' }" @click="go('favorites')">
            <img src="../../public/icons/icon-star-btn.svg" alt="" />
            <span>Favorites</span>
        </button>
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
.bbar_pk{
  position: sticky; bottom: 0; left: 0; right: 0;
  background: #fff; border-top: 1px solid #E8E8E8;
  display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
  padding: 12px 16px; z-index: 10;
}
.bbar_pk__btn{
  display:flex; align-items:center; justify-content:center; gap:8px;
  height: 36px; padding: 0 16px;
  border-radius: 20px; border:0; cursor:pointer;
  background: #BFBFBF; color:#fff; font-weight:700;
}
.bbar_pk__btn img{ width:16px; height:16px; filter: brightness(0) invert(1); }
.bbar_pk__btn.is-active{ background: #F22539; }
</style>