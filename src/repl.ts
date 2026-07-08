import readline from "node:readline";
import { getCommands } from "./command_registry.js";

export function cleanInput(input: string): string[] {
  if (input.trim().length === 0) return [];
  const inputArr = input.trim().toLowerCase().split(" ");
  return inputArr;
}

export function startREPL() {
  const promptString = "Pokedex > ";
  const commands = getCommands();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: promptString,
  });

  rl.prompt();
  rl.on("line", (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const commandName = words[0];

    const command = commands[commandName];

    if (command) {
      try {
        command.callback(commands);
      } catch (err) {
        console.log(err instanceof Error ? err.message : err);
      }
    } else {
      console.log("Unknown command");
    }

    rl.prompt();
  });
}
