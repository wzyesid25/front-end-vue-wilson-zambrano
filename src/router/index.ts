import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

const routes: RouteRecordRaw[] = [
    { path: "/", redirect: "/welcome" },
    { path: "/welcome", name: "welcome", component: () => import("@/pages/WelcomePage.vue"),meta: { minLoader: 800 } },
    // { path: "/loading", name: "loading", component: () => import("@/pages/LoadingPage.vue")meta: { minLoader: 800 } },
    { path: "/list", name: "list", component: () => import("@/pages/ListPage.vue"),meta: { minLoader: 1200 } },
    { path: "/favorites", name: "favorites", component: () => import("@/pages/FavoritesPage.vue"),meta: { minLoader: 300 } },
];

export default createRouter({ history: createWebHistory(), routes });