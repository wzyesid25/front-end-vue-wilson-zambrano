import { mount } from "@vue/test-utils";
import { createTestingPinia } from "@pinia/testing";
import { describe, it, expect } from "vitest";
import PokemonCard from "@/components/PokemonCard.vue";
import { useFavoriteStore } from "@/store/favorites";

describe("PokemonCard", () => {
    it("muestra nombre y togglea favorito", async () => {
        const pinia = createTestingPinia({ stubActions: false });
        const wrapper = mount(PokemonCard, {
            global: { plugins: [pinia] },
            props: { name: "squirtle" },
        });
        expect(wrapper.text()).toContain("Squirtle");

        const store = useFavoriteStore();
        await wrapper.find("button.card_pk__favbtn").trigger("click");
        expect(store.favorites).toContain("squirtle");
    });
});
