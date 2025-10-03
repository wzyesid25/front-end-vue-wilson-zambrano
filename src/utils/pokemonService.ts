import type { PokemonDetails, PokemonListResponse } from "@/types/pokemon";
import { api } from "./api";

export async function getPokemonList(offset = 0, limit = 20) {
    const { data } = await api.get<PokemonListResponse>("/pokemon", {
        params: { offset, limit },
    });
    return data;
}
export async function getPokemonByName(name: string) {
    const { data } = await api.get<PokemonDetails>(`/pokemon/${name}`);
    return data;
}
