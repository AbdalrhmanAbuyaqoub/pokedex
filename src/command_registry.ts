import { commandCatch } from "./command_catch.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandPokedex } from "./command_pokedex.js";
import { commandExit } from "./commnd_exit.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Display a help message desplay",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description:
        "Displays the names of 20 location areas in the Pokemon world.",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 locations.",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description:
        "Displays a list of all the Pokémon in a given location area by name.",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Catching Pokemon adds them to the user's Pokedex.",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description:
        "Prints the name, height, weight, stats and type(s) of the Pokemon.",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description:
        "prints a list of all the names of the Pokemon the user has caught.",
      callback: commandPokedex,
    },
  };
}
