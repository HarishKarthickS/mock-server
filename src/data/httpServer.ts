import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { wait } from "../domain/delay.js";
import {
  FixtureNotFoundError,
  FixtureParseError,
  RouteNotFoundError,
} from "../domain/errors.js";
import { matchRoute } from "../domain/matchRoute.js";
import type { ServerConfig } from "../domain/types.js";
import { loadFixture } from "./loadFixture.js";

export interface RequestLog {
  method: string;
  path: string;
  status: number;
  delayMs: number;
  fixture?: string;
  note?: string;
}

export function createMockHttpServer(
  config: ServerConfig,
  configDir: string,
  onRequest: (entry: RequestLog) => void,
) {
  return createServer(async (req: IncomingMessage, res: ServerResponse) => {
    const method = req.method ?? "GET";
    const path = req.url ?? "/";

    try {
      const hit = matchRoute(config.routes, method, path);
      if (!hit) {
        throw new RouteNotFoundError(method, path.split("?")[0] ?? path);
      }

      await wait(hit.route.delayMs);
      const fixture = loadFixture(configDir, hit.route.fixture);

      res.statusCode = hit.route.status;
      res.setHeader("Content-Type", fixture.contentType);
      res.setHeader("X-Mock-Fixture", hit.route.fixture);
      if (Object.keys(hit.params).length > 0) {
        res.setHeader("X-Mock-Params", JSON.stringify(hit.params));
      }
      res.end(method === "HEAD" ? undefined : fixture.body);

      onRequest({
        method,
        path,
        status: hit.route.status,
        delayMs: hit.route.delayMs,
        fixture: hit.route.fixture,
      });
    } catch (err) {
      if (err instanceof RouteNotFoundError) {
        writeJson(res, 404, {
          error: "no such route",
          method: err.method,
          path: err.path,
        });
        onRequest({ method, path, status: 404, delayMs: 0, note: err.message });
        return;
      }
      if (err instanceof FixtureNotFoundError) {
        writeJson(res, 500, {
          error: "fixture file is missing",
          fixture: err.fixturePath,
        });
        onRequest({
          method,
          path,
          status: 500,
          delayMs: 0,
          note: err.message,
        });
        return;
      }
      if (err instanceof FixtureParseError) {
        writeJson(res, 500, {
          error: "fixture is not valid JSON",
          fixture: err.fixturePath,
        });
        onRequest({
          method,
          path,
          status: 500,
          delayMs: 0,
          note: err.message,
        });
        return;
      }
      writeJson(res, 500, { error: "the mock could not answer" });
      onRequest({
        method,
        path,
        status: 500,
        delayMs: 0,
        note: err instanceof Error ? err.message : "unknown",
      });
    }
  });
}

function writeJson(
  res: ServerResponse,
  status: number,
  payload: Record<string, unknown>,
): void {
  const body = Buffer.from(JSON.stringify(payload), "utf8");
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(body);
}
