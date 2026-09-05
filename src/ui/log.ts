import type { RequestLog } from "../data/httpServer.js";
import { ANSI, dim, statusColor } from "./ansi.js";

export function printListen(
  host: string,
  port: number,
  routeCount: number,
): void {
  const routes = `${routeCount} route${routeCount === 1 ? "" : "s"}`;
  process.stderr.write(
    `Listening on ${ANSI.teal}http://${host}:${port}${ANSI.reset}  ${dim(routes)}\n`,
  );
}

export function printRequest(entry: RequestLog): void {
  const delay = entry.delayMs > 0 ? ` ${entry.delayMs}ms` : "";
  const status = statusColor(entry.status, String(entry.status));
  const extra = entry.note
    ? dim(` ${entry.note}`)
    : entry.fixture
      ? dim(` ${entry.fixture}`)
      : "";
  process.stderr.write(
    `${entry.method} ${entry.path} ${status}${delay}${extra}\n`,
  );
}

export function printFatal(message: string): void {
  process.stderr.write(`mock-server: ${message}\n`);
}
