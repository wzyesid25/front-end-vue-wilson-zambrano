import { setActivePinia, createPinia } from "pinia";
import { describe, it, expect, beforeEach } from "vitest";
import { useFavoriteStore } from "@/store/favorites";

describe("Favorite Store", () => {
    beforeEach(() => setActivePinia(createPinia()));

    it("inicia vacío", () => {
        const store = useFavoriteStore();
        expect(store.favorites).toEqual([]);
    });

    it("toggle agrega y quita", () => {
        const store = useFavoriteStore();
        store.toggle("pikachu");
        expect(store.isFav("pikachu")).toBe(true);
        store.toggle("pikachu");
        expect(store.isFav("pikachu")).toBe(false);
    });
});
