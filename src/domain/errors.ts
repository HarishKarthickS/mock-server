export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

export class FixtureNotFoundError extends Error {
  constructor(public readonly fixturePath: string) {
    super(`fixture file is missing: ${fixturePath}`);
    this.name = "FixtureNotFoundError";
  }
}

export class FixtureParseError extends Error {
  constructor(
    public readonly fixturePath: string,
    cause?: unknown,
  ) {
    super(`fixture is not valid JSON: ${fixturePath}`);
    this.name = "FixtureParseError";
    if (cause instanceof Error) {
      this.cause = cause;
    }
  }
}

export class RouteNotFoundError extends Error {
  constructor(
    public readonly method: string,
    public readonly path: string,
  ) {
    super(`no route answers ${method} ${path}`);
    this.name = "RouteNotFoundError";
  }
}
