import { State } from "./state.js";

export async function commandHelp(state: State): Promise<void> {
  console.log("Welcome to the Pokedex!\n");
  console.log("Usage:");

  for (const name in state.commands) {
    const cmd = state.commands[name];
    console.log(`${cmd.name}: ${cmd.description}`);
  }
  console.log();
}
