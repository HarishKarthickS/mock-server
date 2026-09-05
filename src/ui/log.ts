import type { RequestLog } from "../data/httpServer.js";
import { ANSI } from "./ansi.js";

function flag(text: string): string {
  return `${ANSI.teal}${text}${ANSI.reset}`;
}

export function printListen(
  host: string,
  port: number,
  routeCount: number,
): void {
  process.stderr.write(
    `Listening on ${flag(`http://${host}:${port}`)} with ${routeCount} route` +
      `${routeCount === 1 ? "" : "s"}.\n`,
  );
}

export function printRequest(entry: RequestLog): void {
  const delay = entry.delayMs > 0 ? ` after waiting ${entry.delayMs} ms` : "";
  if (entry.note) {
    process.stderr.write(
      `${flag("note")}  ${entry.method} ${entry.path} -> ${entry.status}${delay}: ${entry.note}\n`,
    );
    return;
  }
  process.stderr.write(
    `ok    ${entry.method} ${entry.path} -> ${entry.status}` +
      `${entry.fixture ? ` from ${entry.fixture}` : ""}${delay}\n`,
  );
}

export function printFatal(message: string): void {
  process.stderr.write(`mock-server: ${message}\n`);
}
