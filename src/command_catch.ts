import { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error("you must provide a pokemon name");
  }
  const pokeName = args[0];

  console.log(`Throwing a Pokeball at ${pokeName}...`);

  if (!pokeName) {
    console.log("Please provide a pokemone name to catch.");
  }

  const pokemon = await state.pokeAPI.fetchPokeInfo(pokeName);
  const pokeExperience = pokemon.base_experience;

  const caught = attemptCatch(pokeExperience);

  if (caught) {
    console.log(`${pokeName} was caught!`);
    state.pokedex[pokeName] = pokemon;
  } else {
    console.log(`${pokeName} escaped!`);
  }
}

export function getCatchProbability(baseExperience: number): number {
  const MAX_BASE_EXPERIENCE = 608; // rough ceiling across the dex
  const MIN_CHANCE = 0.05;
  const MAX_CHANCE = 0.9;

  const ratio = baseExperience / MAX_BASE_EXPERIENCE;
  const probability = MAX_CHANCE - ratio * (MAX_CHANCE - MIN_CHANCE);
  // clamp in case a pokemon's base_experience exceeds our assumed max
  return Math.min(MAX_CHANCE, Math.max(MIN_CHANCE, probability));
}

export function attemptCatch(baseExperience: number): boolean {
  return Math.random() < getCatchProbability(baseExperience);
}
