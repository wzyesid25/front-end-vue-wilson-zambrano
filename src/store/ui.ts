// loader
import { defineStore } from "pinia";

export const useUiStore = defineStore("ui", {
    state: () => ({ isLoading: false, _start: 0 }),
    actions: {
        startLoading() {
            this.isLoading = true;
            this._start = Date.now();
        },
        stopLoading(minDuration = 1200) {  
            const elapsed = Date.now() - this._start;
            const delay = Math.max(minDuration - elapsed, 0);
            setTimeout(() => { this.isLoading = false; }, delay);
        }
    }
});