import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { ConfigError, FixtureNotFoundError } from "../domain/errors.js";
import { loadConfig } from "./loadConfig.js";
import { loadFixture } from "./loadFixture.js";

describe("loadConfig", () => {
  it("loads routes from a JSON file", () => {
    const dir = mkdtempSync(join(tmpdir(), "mock-server-"));
    const path = join(dir, "mock-server.json");
    writeFileSync(
      path,
      JSON.stringify({
        port: 4099,
        routes: [
          { method: "GET", path: "/ok", fixture: "fixtures/ok.json" },
        ],
      }),
    );
    const cfg = loadConfig(path);
    assert.equal(cfg.port, 4099);
    assert.equal(cfg.routes.length, 1);
  });

  it("accepts an empty route list", () => {
    const dir = mkdtempSync(join(tmpdir(), "mock-server-"));
    const path = join(dir, "empty-routes.json");
    writeFileSync(path, JSON.stringify({ routes: [] }));
    const cfg = loadConfig(path);
    assert.deepEqual(cfg.routes, []);
  });

  it("rejects a missing file with a human error", () => {
    assert.throws(
      () => loadConfig(join(tmpdir(), "no-such-mock-server.json")),
      ConfigError,
    );
  });
});

describe("loadFixture", () => {
  it("reads a JSON file relative to the config directory", () => {
    const dir = mkdtempSync(join(tmpdir(), "mock-server-"));
    writeFileSync(join(dir, "users.json"), '[{"id":1}]');
    const loaded = loadFixture(dir, "users.json");
    assert.deepEqual(loaded.json, [{ id: 1 }]);
  });

  it("throws when the fixture file is absent", () => {
    const dir = mkdtempSync(join(tmpdir(), "mock-server-"));
    assert.throws(() => loadFixture(dir, "gone.json"), FixtureNotFoundError);
  });
});
