import { readFileSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";
import {
  FixtureNotFoundError,
  FixtureParseError,
} from "../domain/errors.js";

export interface LoadedFixture {
  json: unknown;
  body: Buffer;
  contentType: string;
}

export function resolveFixturePath(configDir: string, fixture: string): string {
  return isAbsolute(fixture) ? fixture : resolve(configDir, fixture);
}

export function loadFixture(configDir: string, fixture: string): LoadedFixture {
  const abs = resolveFixturePath(configDir, fixture);
  let text: string;
  try {
    text = readFileSync(abs, "utf8");
  } catch {
    throw new FixtureNotFoundError(abs);
  }

  if (text.trim() === "") {
    throw new FixtureParseError(abs);
  }

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch (err) {
    throw new FixtureParseError(abs, err);
  }

  const body = Buffer.from(JSON.stringify(json), "utf8");
  return { json, body, contentType: "application/json; charset=utf-8" };
}
