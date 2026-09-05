export type HttpMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE"
  | "HEAD"
  | "OPTIONS";

export interface RouteSpec {
  method: HttpMethod;
  path: string;
  fixture: string;
  status: number;
  delayMs: number;
}

export interface ServerConfig {
  host: string;
  port: number;
  routes: RouteSpec[];
}

export interface MatchResult {
  route: RouteSpec;
  params: Record<string, string>;
}

export const DEFAULT_HOST = "127.0.0.1";
export const DEFAULT_PORT = 4010;
export const DEFAULT_STATUS = 200;
export const DEFAULT_DELAY_MS = 0;
