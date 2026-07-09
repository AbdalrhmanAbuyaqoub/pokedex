import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 500, // 1/2 second
  },
  {
    key: "https://example.com/path",
    val: "moretestdata",
    interval: 1000, // 1 second
  },
])("Test Caching $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);

  cache.add(key, val);
  const cached = cache.get<string>(key);
  expect(cached).toBe(val);

  await new Promise((resolve) => setTimeout(resolve, interval * 2));
  const reaped = cache.get<string>(key);
  expect(reaped).toBe(undefined);

  cache.stopReapLoop();
});

test("get returns undefined for a missing key", () => {
  const cache = new Cache(1000);

  const result = cache.get<string>("https://does-not-exist.com");
  expect(result).toBe(undefined);

  cache.stopReapLoop();
});

test("add then get returns the exact stored value immediately", () => {
  const cache = new Cache(1000);

  const value = { name: "pastoria-city-area", id: 1 };
  cache.add("https://example.com/location/1", value);

  const result = cache.get<typeof value>("https://example.com/location/1");
  expect(result).toEqual(value);

  cache.stopReapLoop();
});

test("stopReapLoop prevents further reaping", async () => {
  const interval = 200;
  const cache = new Cache(interval);

  cache.add("https://example.com", "stays-forever");
  cache.stopReapLoop();

  await new Promise((resolve) => setTimeout(resolve, interval * 3));

  const result = cache.get<string>("https://example.com");
  expect(result).toBe("stays-forever");
});
