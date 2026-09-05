import type { MatchResult, RouteSpec } from "./types.js";

function stripQuery(urlPath: string): string {
  const q = urlPath.indexOf("?");
  const raw = q === -1 ? urlPath : urlPath.slice(0, q);
  if (raw.length > 1 && raw.endsWith("/")) {
    return raw.slice(0, -1);
  }
  return raw || "/";
}

function compile(pattern: string): { keys: string[]; regex: RegExp } {
  const keys: string[] = [];
  const escaped = pattern
    .split("/")
    .map((segment) => {
      if (segment.startsWith(":") && segment.length > 1) {
        keys.push(segment.slice(1));
        return "([^/]+)";
      }
      return segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    })
    .join("/");
  return { keys, regex: new RegExp(`^${escaped}$`) };
}

export function matchRoute(
  routes: readonly RouteSpec[],
  method: string,
  urlPath: string,
): MatchResult | null {
  const path = stripQuery(urlPath);
  const verb = method.toUpperCase();

  for (const route of routes) {
    if (route.method !== verb) {
      continue;
    }
    const { keys, regex } = compile(route.path);
    const found = path.match(regex);
    if (!found) {
      continue;
    }
    const params: Record<string, string> = {};
    keys.forEach((key, i) => {
      params[key] = decodeURIComponent(found[i + 1] ?? "");
    });
    return { route, params };
  }

  return null;
}
