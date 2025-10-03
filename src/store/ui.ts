// loader
import { defineStore } from "pinia";

export const useUiStore = defineStore("ui", {
    state: () => ({ isLoading: false }),
    actions: {
        startLoading() { this.isLoading = true; },
        stopLoading() { this.isLoading = false; }
    }
});