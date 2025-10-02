import { defineStore } from "pinia";

const STORAGE_KEY = "pfwz:favorites";
const SCHEMA_VERSION = 1;

export interface FavoritesState {
    favorites: string[];
    hydrated: boolean;     // evita dobles cargas
    version: number;       // por si migras el formato mañana
}

export const useFavoriteStore = defineStore("favorites", {
    state: (): FavoritesState => ({
        favorites: [],
        hydrated: false,
        version: SCHEMA_VERSION,
    }),
    getters: {
        isFav: (s) => (name: string) => s.favorites.includes(name),
    },
    actions: {
        load() {
            if (this.hydrated) return; // ya cargado
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) {
                    this.hydrated = true;
                    return;
                }
                const parsed = JSON.parse(raw);

                // Validación sencilla (evita reventar si hay basura)
                const isValidArrayOfStrings =
                    parsed &&
                    typeof parsed === "object" &&
                    Array.isArray(parsed.favorites) &&
                    parsed.favorites.every((x: unknown) => typeof x === "string");

                if (isValidArrayOfStrings) {
                    // Migración simple por versión (por si mañana cambias el shape)
                    const version = typeof parsed.version === "number" ? parsed.version : 1;
                    if (version <= SCHEMA_VERSION) {
                        this.favorites = parsed.favorites;
                    } else {
                        // Si viene una versión futura, decide: limpiar/ignorar/parcial
                        this.favorites = parsed.favorites;
                    }
                } else {
                    // dato inválido → limpiar
                    localStorage.removeItem(STORAGE_KEY);
                }
            } catch (e) {
                console.warn("[favorites] invalid data in localStorage:", e);
                localStorage.removeItem(STORAGE_KEY);
            } finally {
                this.hydrated = true;
            }
        },
        save() {
            const payload = {
                version: SCHEMA_VERSION,
                favorites: this.favorites,
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        },
        toggle(name: string) {
            this.favorites = this.isFav(name)
                ? this.favorites.filter((n) => n !== name)
                : [...this.favorites, name];
            this.save();
        },
        clear() {
            this.favorites = [];
            this.save();
        },
    },
});
