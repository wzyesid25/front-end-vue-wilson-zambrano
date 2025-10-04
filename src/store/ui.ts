import { defineStore } from "pinia";

type ToastType = "success" | "error" | "info";
export interface ToastItem {
    id: number;
    message: string;
    type: ToastType;
    duration: number; // ms
}
export const useUiStore = defineStore("ui", {
    state: () => ({
        isLoading: false, _start: 0, toasts: [] as ToastItem[], _nextId: 1,
    }),
    actions: {
        startLoading() {
            this.isLoading = true;
            this._start = Date.now();
        },
        stopLoading(minDuration = 1200) {
            const elapsed = Date.now() - this._start;
            const delay = Math.max(minDuration - elapsed, 0);
            setTimeout(() => { this.isLoading = false; }, delay);
        },
        toast(message: string, type: ToastType = "success", duration = 2000) {
            const id = this._nextId++;
            this.toasts.push({ id, message, type, duration });
            setTimeout(() => this.dismiss(id), duration);
        },
        dismiss(id: number) {
            this.toasts = this.toasts.filter(t => t.id !== id);
        }
    }
});