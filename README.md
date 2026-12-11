# Utilidades

> A small, dependency-free JavaScript utility library: maths, arrays, strings, 2D physics (`Vector2`) and classic data structures, with TypeScript types included.

[![npm version](https://img.shields.io/npm/v/utilidades)](https://www.npmjs.com/package/utilidades)
[![npm downloads](https://img.shields.io/npm/dm/utilidades)](https://www.npmjs.com/package/utilidades)
[![Build](https://img.shields.io/github/actions/workflow/status/201flaviosilva/utilidades/Build.yml?branch=main&label=build)](https://github.com/201flaviosilva/utilidades/actions/workflows/Build.yml)
[![License: MIT](https://img.shields.io/npm/l/utilidades)](./LICENSE)

## Features

- **Organised by namespace:** `Arrays`, `DataStructures`, `Maths`, `Physics` and `Strings`, plus general helpers at the top level (random values, logic, dates, events, Fibonacci and more).
- **Zero runtime dependencies.**
- **ESM and CommonJS:** an ES module build for bundlers and modern runtimes, and a UMD/CommonJS build for `require`.
- **TypeScript types included:** they are generated from the JSDoc of every function, so editors show the same documentation and examples.
- **Named exports:** import only what you use, so bundlers can tree-shake the rest.

## Installation

```sh
npm install utilidades
```

To install a specific tag straight from GitHub:

```sh
npm install https://github.com/201flaviosilva/utilidades#v2.0.0
```

## Usage

### ES modules

```js
import { randomInt, Maths, Physics } from "utilidades";

randomInt(1, 6); // e.g. 4
Maths.clamp(15, 0, 10); // 10

const position = new Physics.Vector2(3, 4);
position.magnitude(); // 5
```

You can also destructure a namespace:

```js
import { DataStructures } from "utilidades";

const { Stack } = DataStructures;
const stack = new Stack([10, 20, 30]);
stack.peek(); // 30
```

### CommonJS

```js
const { randomInt, Arrays } = require("utilidades");

Arrays.chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
```

### TypeScript

You don't need to install anything extra: the types ship with the package (`types/main.d.ts`) and are picked up automatically through the `exports` field.

### CDN (jsDelivr)

```html
<script type="module">
  import { randomInt } from "https://cdn.jsdelivr.net/npm/utilidades@2/+esm";

  console.log(randomInt(1, 20));
</script>
```

Pin the version in the URL so that a new release can't change your page.

## What's inside

| Namespace | Covers | Some exports |
| --- | --- | --- |
| `Arrays` | Picking, sorting, chunking and comparing arrays | `chunk`, `shuffle`, `choice`, `sortAscendingObject`, `isItemInCommon` |
| `DataStructures` | Classic structures with a consistent API | `LinkedList`, `DoublyLinkedList`, `Stack`, `Queue`, `BinarySearchTree` |
| `Maths` | Number helpers, statistics, interpolation, angles | `clamp`, `lerp`, `map`, `median`, `mode`, `range`, `degreesToRadians` |
| `Physics` | 2D vectors, shape dimensions, distances and angles | `Vector2`, `calcDistanceBetweenTwoPoints`, `calcRectangleCenter`, `topDownCarMovimentation` |
| `Strings` | String helpers | `capitalize` |
| *(top level)* | Random values, logic, dates, events, Fibonacci, misc | `randomInt`, `randomString`, `randomColor`, `and` / `or` / `xor`, `getDate`, `EventSystem`, `Fibonacci`, `sleep`, `compare2Objects` |

The [API documentation](https://201flaviosilva.github.io/utilidades/) lists every function, with its parameters, return value and examples.

## Upgrading

Version 2.0 contains **breaking changes** compared with 1.x — read the [migration guide](https://github.com/201flaviosilva/utilidades/wiki/Migrating-to-v2) before upgrading. For example:

- `Vector2.magnitude()` and `Vector2.distance()` now return real lengths.
- `clone`, `decimal2Binary` and `binary2Decimal` are removed in favour of native alternatives.

See the [CHANGELOG](./CHANGELOG.md) for the full list and the replacement for each removed function.

## Documentation

- [API documentation](https://201flaviosilva.github.io/utilidades/), generated from the JSDoc.
- Wiki:
  - [Getting Started](https://github.com/201flaviosilva/utilidades/wiki/Getting-Started)
  - [Modules](https://github.com/201flaviosilva/utilidades/wiki/Modules)
  - [Custom Build](https://github.com/201flaviosilva/utilidades/wiki/Custom-Build)
  - [Development](https://github.com/201flaviosilva/utilidades/wiki/Development)
- [Changelog](./CHANGELOG.md)
- [Releases](https://github.com/201flaviosilva/utilidades/releases)
- [Examples on CodeSandbox](https://codesandbox.io/examples/package/utilidades)
- [Projects using Utilidades](https://github.com/201flaviosilva/utilidades/network/dependents)

## Development

You need Node.js >= 22.12 and npm >= 11. The `.nvmrc` file pins Node 24.

```sh
git clone https://github.com/201flaviosilva/utilidades.git
cd utilidades
npm ci
npm test
```

The project's `.npmrc` hardens installs:

- It only accepts package versions published at least 7 days ago.
- It never runs dependency install scripts.
- It refuses git dependencies.
- It pins exact versions.

| Command | Description |
| --- | --- |
| `npm test` | Run the test suite once (Vitest) |
| `npm run test:dev` | Run the tests in watch mode |
| `npm run coverage` | Run the tests with V8 coverage |
| `npm run lint` | Lint the project with ESLint |
| `npm run lint:fix` | Lint and auto-fix what ESLint can fix |
| `npm run compile` | Build the library bundles into `dist/` (`utilidades.js` ESM, `utilidades.umd.cjs` UMD/CommonJS) |
| `npm run types` | Generate the TypeScript declarations into `types/` from the JSDoc |
| `npm run jsdoc` | Build the documentation website into `docs/` |
| `npm run docs:serve` | Serve the built `docs/` at http://127.0.0.1:4173/utilidades/ (the site uses absolute `/utilidades/` paths, so opening `index.html` directly does not load its CSS and JS) |
| `npm run build` | `clear`, then `compile`, `jsdoc` and `types` |
| `npm run clear` | Delete the `dist/`, `types/` and `docs/` folders (works on every OS) |
| `npm run audit:deps` | Audit dependencies (moderate and above) and verify registry signatures |
| `npm run check` | Everything CI checks, in one command: `audit:deps`, `lint`, `test` and `build` |
| `npm run release` | `check`, then `npm publish` from your machine — a fallback; releases are normally published by the `Publish.yml` workflow |

The [Development](https://github.com/201flaviosilva/utilidades/wiki/Development) wiki page explains the testing conventions, including how known bugs are pinned with `it.fails`.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before you open a pull request, and follow the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Security

Please don't report vulnerabilities in public issues. [SECURITY.md](./SECURITY.md) explains how to report them privately.

## License

[MIT](./LICENSE) © Flavio Silva