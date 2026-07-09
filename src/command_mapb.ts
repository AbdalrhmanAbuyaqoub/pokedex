import { State } from "./state.js";

//If you're on the first "page" of results, this command should just print "you're on the first page".
export async function commandMapb(state: State): Promise<void> {
  if (!state.prevLocationsURL) {
    console.log("you'r on the first page.");
    return;
  }

  const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const location of locations.results) {
    console.log(location.name);
  }
}
