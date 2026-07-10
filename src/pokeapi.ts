import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  #cache: Cache;

  constructor() {
    this.#cache = new Cache(30_000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;

    const cached = this.#cache.get<ShallowLocations>(url);
    if (cached) {
      console.log(`!!! returned from cache !!!`);
      return cached;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    this.#cache.add(url, data);
    return data as ShallowLocations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cached = this.#cache.get<Location>(url);
    if (cached) {
      console.log("!!! returned from cache !!!");
      return cached;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch location: ${response.status}`);
    }

    const data = await response.json();
    this.#cache.add(url, data);
    return data;
  }
}

export type ShallowLocations = {
  next: string | null;
  previous: string | null;
  results: item[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: item;
  }[];
};
export type item = {
  name: string;
  url: string;
};
