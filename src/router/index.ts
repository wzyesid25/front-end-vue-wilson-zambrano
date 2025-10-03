import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
    { path: "/", redirect: "/welcome" },
    { path: "/welcome", name: "welcome", component: () => import("@/pages/WelcomePage.vue") },
    { path: "/loading", name: "loading", component: () => import("@/pages/LoadingPage.vue") },
    { path: "/list", name: "list", component: () => import("@/pages/ListPage.vue") },
];

export default createRouter({ history: createWebHistory(), routes });