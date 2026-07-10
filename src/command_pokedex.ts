import { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
  if (Object.keys(state.pokedex).length === 0) {
    console.log("Pokedex is empty, you haven't caught any pokemons.");
    return;
  }

  console.log("Your Pokedex:");
  for (const name in state.pokedex) {
    console.log(`  - ${name}`);
  }
}
