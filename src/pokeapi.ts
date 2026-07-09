export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return (await response.json()) as ShallowLocations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location/${locationName}`;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch location: ${response.status}`);
    }
    return (await response.json()) as Location;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: item[];
};

export type Location = {
  areas: item[];
  game_indices: Array<{
    game_index: number;
    generation: item;
  }>;
  id: number;
  name: string;
  names: Array<{
    language: item;
    name: string;
  }>;
  region: item;
};

export type item = {
  name: string;
  url: string;
};
