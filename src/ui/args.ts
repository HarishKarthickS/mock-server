import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export interface CliFlags {
  help: boolean;
  version: boolean;
  config?: string;
  port?: number;
  host?: string;
}

export class UsageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "UsageError";
  }
}

export function parseArgs(argv: string[]): CliFlags {
  const flags: CliFlags = { help: false, version: false };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? "";
    switch (arg) {
      case "-h":
      case "--help":
        flags.help = true;
        break;
      case "-V":
      case "--version":
        flags.version = true;
        break;
      case "-c":
      case "--config":
        flags.config = needValue(argv, i, arg);
        i += 1;
        break;
      case "-p":
      case "--port": {
        const raw = needValue(argv, i, arg);
        const port = Number(raw);
        if (!Number.isInteger(port) || port < 1 || port > 65535) {
          throw new UsageError(`${arg} expects a TCP port, not ${raw}`);
        }
        flags.port = port;
        i += 1;
        break;
      }
      case "-H":
      case "--host":
        flags.host = needValue(argv, i, arg);
        i += 1;
        break;
      default:
        throw new UsageError(
          `I do not know ${arg}. Try mock-server --help for the manual page.`,
        );
    }
  }

  return flags;
}

function needValue(argv: string[], i: number, flag: string): string {
  const next = argv[i + 1];
  if (!next || next.startsWith("-")) {
    throw new UsageError(`${flag} needs a value`);
  }
  return next;
}

export function readPackageVersion(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const candidates = [
    join(here, "..", "..", "package.json"),
    join(here, "..", "package.json"),
  ];
  for (const path of candidates) {
    try {
      const pkg = JSON.parse(readFileSync(path, "utf8")) as { version?: string };
      if (pkg.version) {
        return pkg.version;
      }
    } catch {
      /* try next */
    }
  }
  return "0.0.0";
}
