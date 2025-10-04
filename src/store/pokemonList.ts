import { getPokemonList } from "@/utils/pokemonService";
import { defineStore } from "pinia";

export interface PokemonListItem { name: string; url?: string; }
export interface PokemonListState {
    items: PokemonListItem[];
    offset: number;
    limit: number;
    next: string | null;
    loading: boolean;
    hydrated: boolean;
    error: string | null;
}
export const usePokemonListStore = defineStore("pokemonList", {
    state: (): PokemonListState => ({
        items: [],
        offset: 0,
        limit: 20,
        next: null,
        loading: false,
        hydrated: false,
        error: null,
    }),
    actions: {
        async fetchNextPage() {
            if (this.loading) return;
            this.loading = true;
            this.error = null;
            try {
                const data = await getPokemonList(this.offset, this.limit);
                // console.log("[pokemonList] fetched:", data.results?.length, "next:", data.next);
                this.items.push(...(data.results ?? []));
                this.next = data.next;
                this.offset += this.limit;
                this.hydrated = true;
            } catch (e) {
                console.error("[pokemonList] error:", e);
                this.error = "No se pudo cargar la lista.";
            } finally {
                this.loading = false;
            }
        },
        reset() {
            this.items = [];
            this.offset = 0;
            this.next = null;
            this.loading = false;
            this.hydrated = false;
            this.error = null;
        },
    },
});