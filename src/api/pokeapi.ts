import type { PokemonSummary } from '../types/pokemon';

const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

export const MAX_POKEDEX_ID = 1025;

function titleCase(s: string) {
  return s
    .split('-')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

export async function fetchPokemon(id: number): Promise<PokemonSummary> {
  const res = await fetch(`${POKEAPI_BASE}/pokemon/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch Pokémon #${id}`);
  const data = (await res.json()) as any;

  const types = (data.types ?? []).map((t: any) => titleCase(t.type.name));
  // Deduplicate abilities (some Pokémon have duplicate ability names)
  const abilitiesRaw = (data.abilities ?? []).map((a: any) => titleCase(a.ability.name));
  const abilities = Array.from(new Set<string>(abilitiesRaw)).slice(0, 4);

  const dreamWorldSvgUrl: string | null = data?.sprites?.other?.dream_world?.front_default ?? null;
  const officialArtworkPngUrl: string =
    data?.sprites?.other?.['official-artwork']?.front_default ??
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${data.id}.png`;

  return {
    id: data.id,
    name: titleCase(data.name),
    types,
    abilities,
    dreamWorldSvgUrl,
    officialArtworkPngUrl,
  };
}

export function randomPokemonId(exclude: number[] = []) {
  // Try a handful of times to avoid repeats; fall back to anything.
  for (let i = 0; i < 10; i++) {
    const candidate = 1 + Math.floor(Math.random() * MAX_POKEDEX_ID);
    if (!exclude.includes(candidate)) return candidate;
  }
  return 1 + Math.floor(Math.random() * MAX_POKEDEX_ID);
}

