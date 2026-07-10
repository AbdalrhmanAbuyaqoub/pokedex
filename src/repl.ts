import { initState, State } from "./state.js";

export function cleanInput(input: string): string[] {
  if (input.trim().length === 0) return [];
  const inputArr = input.trim().toLowerCase().split(" ");
  return inputArr;
}

export async function startREPL(state: State) {
  state.rl.prompt();

  state.rl.on("line", async (input) => {
    const words = cleanInput(input);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words[0];
    const args = words.slice(1);

    const command = state.commands[commandName];

    if (command) {
      try {
        await command.callback(state, ...args);
      } catch (err) {
        console.log(err instanceof Error ? err.message : err);
      }
    } else {
      console.log("Unknown command");
    }

    console.log();

    state.rl.prompt();
  });
}
