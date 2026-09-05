import { dim, heading, option } from "./ansi.js";

export function renderHelp(): string {
  const lines = [
    heading("Usage:"),
    `  mock-server [${option("-c")} file] [${option("-p")} port] [${option("-H")} host]`,
    `  mock-server ${option("-h")} | ${option("--help")}`,
    `  mock-server ${option("-V")} | ${option("--version")}`,
    "",
    "  Serve JSON fixtures over HTTP from a route table.",
    "  Paths, status codes, and optional delays live in the JSON file.",
    "",
    heading("Options:"),
    `  ${option("-c")}, ${option("--config")} <file>     Route table ${dim("(default: mock-server.json)")}`,
    `  ${option("-p")}, ${option("--port")} <number>     Port ${dim("(default: 4010)")}`,
    `  ${option("-H")}, ${option("--host")} <address>    Bind address ${dim("(default: 127.0.0.1)")}`,
    `  ${option("-h")}, ${option("--help")}              Show this help and exit`,
    `  ${option("-V")}, ${option("--version")}           Show version and exit`,
    "",
    heading("Examples:"),
    dim("  $ mock-server"),
    dim("  $ mock-server -c mock-server.json -p 4010"),
    dim("  $ curl -i http://127.0.0.1:4010/users"),
    "",
  ];
  return lines.join("\n");
}

export function printHelp(out: NodeJS.WritableStream = process.stdout): void {
  out.write(`${renderHelp()}\n`);
}
