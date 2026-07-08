import type { CLICommand } from "./command.js";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./commnd_exit.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Desplay a help message",
      callback: commandHelp,
    },
  };
}
