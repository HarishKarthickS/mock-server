import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { matchRoute } from "./matchRoute.js";
import type { RouteSpec } from "./types.js";

const routes: RouteSpec[] = [
  {
    method: "GET",
    path: "/users",
    fixture: "users.json",
    status: 200,
    delayMs: 0,
  },
  {
    method: "GET",
    path: "/users/:id",
    fixture: "user.json",
    status: 200,
    delayMs: 0,
  },
  {
    method: "POST",
    path: "/users",
    fixture: "created.json",
    status: 201,
    delayMs: 0,
  },
];

describe("matchRoute", () => {
  it("matches an exact path and method", () => {
    const hit = matchRoute(routes, "GET", "/users");
    assert.equal(hit?.route.fixture, "users.json");
  });

  it("fills named path parameters", () => {
    const hit = matchRoute(routes, "GET", "/users/42?extra=1");
    assert.equal(hit?.params.id, "42");
  });

  it("does not confuse GET with POST", () => {
    const hit = matchRoute(routes, "POST", "/users");
    assert.equal(hit?.route.status, 201);
  });

  it("returns null when nothing fits", () => {
    assert.equal(matchRoute(routes, "DELETE", "/users/42"), null);
  });
});
