export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: { name: string; url: string }[];
}

export interface PokemonDetails {
    id: number;
    name: string;
    height: number;
    weight: number;
    types: { slot: number; type: { name: string; url: string } }[];
    sprites: { other?: { ["official-artwork"]?: { front_default?: string } } };
}
