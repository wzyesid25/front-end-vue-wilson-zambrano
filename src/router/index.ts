import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
    { path: "/", redirect: "/welcome" },
    { path: "/welcome", name: "welcome", component: () => import("@/pages/WelcomePage.vue") },

];

export default createRouter({ history: createWebHistory(), routes });