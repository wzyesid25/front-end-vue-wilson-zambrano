import { describe, it, expect, vi, beforeEach } from "vitest";
import * as service from "@/utils/pokemonService";
import { api } from "@/utils/api";

vi.mock("@/utils/api", () => {
    return {
        api: { get: vi.fn() }
    };
});

describe("pokemonService", () => {
    beforeEach(() => vi.resetAllMocks());

    it("getPokemonList llama endpoint con params", async () => {
        (api.get as any).mockResolvedValueOnce({
            data: { results: [{ name: "bulbasaur", url: "..." }], next: null, previous: null, count: 1 }
        });

        const data = await service.getPokemonList(0, 20);
        expect(api.get).toHaveBeenCalledWith("/pokemon", { params: { offset: 0, limit: 20 } });
        expect(data.results[0]?.name).toBe("bulbasaur");
    });

    it("getPokemonByName devuelve detalles", async () => {
        (api.get as any).mockResolvedValueOnce({ data: { name: "pikachu", weight: 60, height: 4, types: [] } });
        const data = await service.getPokemonByName("pikachu");
        expect(api.get).toHaveBeenCalledWith("/pokemon/pikachu");
        expect(data.name).toBe("pikachu");
    });
});
