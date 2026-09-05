import { readFileSync } from "node:fs";
import { dirname, isAbsolute, resolve } from "node:path";
import { ConfigError } from "../domain/errors.js";
import { normalizeRoute } from "../domain/normalizeRoute.js";
import {
  DEFAULT_HOST,
  DEFAULT_PORT,
  type ServerConfig,
} from "../domain/types.js";

export function resolveConfigPath(given: string | undefined, cwd: string): string {
  const name = given?.trim() || "mock-server.json";
  return isAbsolute(name) ? name : resolve(cwd, name);
}

export function loadConfig(configPath: string): ServerConfig {
  let text: string;
  try {
    text = readFileSync(configPath, "utf8");
  } catch {
    throw new ConfigError(
      `cannot read the route table at ${configPath}. Pass -c PATH or put mock-server.json in this directory.`,
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new ConfigError(`${configPath} is not valid JSON`);
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new ConfigError("the route table must be a JSON object");
  }

  const rec = parsed as Record<string, unknown>;
  const host = rec.host === undefined ? DEFAULT_HOST : String(rec.host).trim();
  if (!host) {
    throw new ConfigError("host must not be empty");
  }

  const port = rec.port === undefined ? DEFAULT_PORT : Number(rec.port);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new ConfigError("port must be an integer from 1 to 65535");
  }

  if (!Array.isArray(rec.routes)) {
    throw new ConfigError("routes must be an array (it may be empty)");
  }

  const routes = rec.routes.map((item, i) => normalizeRoute(item, i));
  return { host, port, routes };
}

export function configDirectory(configPath: string): string {
  return dirname(resolve(configPath));
}
