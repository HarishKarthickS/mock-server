import type { RequestLog } from "../data/httpServer.js";
import { ANSI, navy } from "./ansi.js";

function yellow(text: string): string {
  return `${ANSI.yellow}${text}${ANSI.reset}`;
}

export function printListen(
  host: string,
  port: number,
  routeCount: number,
): void {
  const where = `${host}:${port}`;
  process.stderr.write(
    `${ANSI.navyBg}${ANSI.yellow}${ANSI.bold} MOCK-SERVER ${ANSI.reset} ` +
      `listening on ${yellow(where)} with ${routeCount} route` +
      `${routeCount === 1 ? "" : "s"}.\n`,
  );
  process.stderr.write(
    navy(
      "This is a fixture server, not a log collector. Requests print as sentences.\n",
    ),
  );
}

export function printRequest(entry: RequestLog): void {
  const delay = entry.delayMs > 0 ? ` after waiting ${entry.delayMs} ms` : "";
  if (entry.note) {
    process.stderr.write(
      `${yellow("note")}  ${entry.method} ${entry.path} -> ${entry.status}${delay}: ${entry.note}\n`,
    );
    return;
  }
  process.stderr.write(
    `ok    ${entry.method} ${entry.path} -> ${entry.status}` +
      `${entry.fixture ? ` from ${entry.fixture}` : ""}${delay}\n`,
  );
}

export function printFatal(message: string): void {
  process.stderr.write(`${yellow("mock-server:")} ${message}\n`);
}
