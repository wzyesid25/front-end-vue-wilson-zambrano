import { defineStore } from "pinia";

const STORAGE_KEY = "pfwz:favorites";

export interface FavoritesState {
    favorites: string[];
}
export const useFavoriteStore = defineStore("favorites", {
    state: (): FavoritesState => ({
        favorites: [],
    }),
    getters: {
        // Getter para consultar si un Pokémon está en favoritos
        isFav: (state) => {
            return (name: string) => state.favorites.includes(name);
        },
    },
    actions: {
        toggle(name: string) {
            this.favorites = this.favorites.includes(name) ? this.favorites.filter(n => n !== name) : [...this.favorites, name];
        },
    },
});