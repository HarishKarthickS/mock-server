# mock-server

A small CLI that maps HTTP routes to JSON fixture files. Flags, delays, and status codes — no dashboard.

![`mock-server --help`](docs/help.svg)

Captured output of `mock-server --help` also lives in [`docs/help.txt`](docs/help.txt).

## How to run

Needs Node 20+.

```bat
cd mock-server
npm install
npx tsx src/cli.ts --help
npx tsx src/cli.ts -c mock-server.json -p 4010
```

In another terminal:

```bat
curl -i http://127.0.0.1:4010/users
curl -i http://127.0.0.1:4010/empty
curl -i http://127.0.0.1:4010/fail
curl -i http://127.0.0.1:4010/no-such-route
curl -i http://127.0.0.1:4010/missing-file
curl -i http://127.0.0.1:4010/broken
```

An empty route table (every request 404) is in `examples/empty-routes.json`:

```bat
npx tsx src/cli.ts -c examples/empty-routes.json
```

Build the installed binary:

```bat
npm run build
node dist/cli.js --help
```

Tests:

```bat
npm test
```

## Route table

`mock-server.json` is a JSON object:

| Field | Meaning |
| --- | --- |
| `host` | Bind address (default `127.0.0.1`) |
| `port` | TCP port (default `4010`) |
| `routes[]` | Method, path (`/users/:id` allowed), `fixture` file, `status`, `delayMs` |

Fixture paths are resolved next to the config file. Bodies stay on disk so reviews see the exact JSON.

## Layout

- `src/domain` — matching, delays, status codes, errors
- `src/data` — read the table, read fixtures, listen on HTTP
- `src/ui` — `--help`, flags, request lines on stderr

## License

MIT. See [LICENSE](LICENSE).

## Fixture files

Use route tables and fixtures you trust. Fixture paths are resolved relative to the configuration directory; this tool is intended for local development.
