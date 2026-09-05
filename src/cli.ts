#!/usr/bin/env node
import { createMockHttpServer } from "./data/httpServer.js";
import {
  configDirectory,
  loadConfig,
  resolveConfigPath,
} from "./data/loadConfig.js";
import { ConfigError } from "./domain/errors.js";
import { parseArgs, readPackageVersion, UsageError } from "./ui/args.js";
import { printHelp } from "./ui/help.js";
import { printFatal, printListen, printRequest } from "./ui/log.js";

async function main(): Promise<number> {
  let flags;
  try {
    flags = parseArgs(process.argv.slice(2));
  } catch (err) {
    printFatal(err instanceof Error ? err.message : String(err));
    return 2;
  }

  if (flags.help) {
    printHelp();
    return 0;
  }

  if (flags.version) {
    process.stdout.write(`mock-server ${readPackageVersion()}\n`);
    return 0;
  }

  const configPath = resolveConfigPath(flags.config, process.cwd());
  let config;
  try {
    config = loadConfig(configPath);
  } catch (err) {
    const message =
      err instanceof ConfigError ? err.message : String(err);
    printFatal(message);
    return 1;
  }

  if (flags.port !== undefined) {
    config.port = flags.port;
  }
  if (flags.host !== undefined) {
    config.host = flags.host;
  }

  const configDir = configDirectory(configPath);
  const server = createMockHttpServer(config, configDir, printRequest);

  try {
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(config.port, config.host, () => resolve());
    });
  } catch (err) {
    printFatal(err instanceof Error ? err.message : String(err));
    return 1;
  }

  printListen(config.host, config.port, config.routes.length);
  if (config.routes.length === 0) {
    printFatal(
      "the route table is empty. Incoming requests will all receive 404 until you add fixtures.",
    );
  }

  await new Promise<void>((resolve) => {
    const stop = () => {
      server.close(() => resolve());
    };
    process.on("SIGINT", stop);
    process.on("SIGTERM", stop);
  });

  return 0;
}

main().then(
  (code) => {
    process.exitCode = code;
  },
  (err) => {
    printFatal(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  },
);
