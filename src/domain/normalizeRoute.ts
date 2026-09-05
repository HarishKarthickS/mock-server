import { ConfigError } from "./errors.js";
import {
  DEFAULT_DELAY_MS,
  DEFAULT_STATUS,
  type HttpMethod,
  type RouteSpec,
} from "./types.js";

const METHODS: readonly HttpMethod[] = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
];

function isMethod(value: string): value is HttpMethod {
  return (METHODS as readonly string[]).includes(value);
}

export function normalizeRoute(raw: unknown, index: number): RouteSpec {
  if (raw === null || typeof raw !== "object") {
    throw new ConfigError(`route ${index} must be an object`);
  }

  const rec = raw as Record<string, unknown>;
  const methodRaw = String(rec.method ?? "GET").toUpperCase();
  if (!isMethod(methodRaw)) {
    throw new ConfigError(
      `route ${index} uses an unknown method ${methodRaw}`,
    );
  }

  const path = String(rec.path ?? "").trim();
  if (!path.startsWith("/")) {
    throw new ConfigError(`route ${index} path must start with /`);
  }

  const fixture = String(rec.fixture ?? "").trim();
  if (!fixture) {
    throw new ConfigError(`route ${index} needs a fixture file path`);
  }

  const status = rec.status === undefined ? DEFAULT_STATUS : Number(rec.status);
  if (!Number.isInteger(status) || status < 100 || status > 599) {
    throw new ConfigError(`route ${index} status must be an HTTP code`);
  }

  const delayMs =
    rec.delayMs === undefined ? DEFAULT_DELAY_MS : Number(rec.delayMs);
  if (!Number.isFinite(delayMs) || delayMs < 0) {
    throw new ConfigError(`route ${index} delayMs must be zero or more`);
  }

  return {
    method: methodRaw,
    path: path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path,
    fixture,
    status,
    delayMs: Math.floor(delayMs),
  };
}
