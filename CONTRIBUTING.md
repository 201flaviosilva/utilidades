# Contributing to Utilidades

Thank you for taking the time to contribute! Utilidades is a small JavaScript utilities library, and every bug report, idea, test or line of documentation helps.

By participating you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- **Report a bug** — open a [bug report](https://github.com/201flaviosilva/utilidades/issues/new/choose) with a minimal reproduction.
- **Suggest a feature** — open a [feature request](https://github.com/201flaviosilva/utilidades/issues/new/choose) describing the problem and the API you would like.
- **Fix a bug or add a function** — see the workflow below.
- **Improve tests or documentation** — the JSDoc (API docs), the [wiki](https://github.com/201flaviosilva/utilidades/wiki) and this repository's Markdown files are all welcome targets.
- **Report a security problem** — never in a public issue; follow [SECURITY.md](SECURITY.md).

## Before you start

1. Search the [existing issues](https://github.com/201flaviosilva/utilidades/issues) — someone may already be working on it.
2. For a new function or a behaviour change, **open an issue first** so the API can be agreed before you write code. Small, obvious bug fixes can go straight to a pull request.
3. Check whether native JavaScript already covers it. The project removes helpers that the language now provides (for example `structuredClone` replaced `clone`), so a new helper needs a reason to exist.

## Setup

### Requirements

- Node.js **>= 22.12** (the repository's `.nvmrc` pins **24**; run `nvm use` if you use nvm)
- npm **>= 11**
- Git

### Fork, clone and install

```sh
git clone https://github.com/<your-user>/utilidades.git
cd utilidades
npm ci
```

Use `npm ci` (not `npm install`) so you get exactly the versions in `package-lock.json`.

### Why installs are strict

The repository's `.npmrc` hardens the npm supply chain. **Please do not loosen it** in a pull request:

| Setting | Effect |
| --- | --- |
| `min-release-age=7` | Only versions published at least 7 days ago are installed; most malicious releases are pulled within days. |
| `ignore-scripts=true` | Dependency install scripts (`preinstall`/`postinstall`) never run. |
| `allow-git=none` | Dependencies cannot be fetched straight from git repositories. |
| `save-exact=true` | New dependencies are pinned to an exact version. |
| `engine-strict=true` | Packages that do not support your Node.js version are refused. |
| `audit-level=moderate` | `npm audit` fails on moderate or higher vulnerabilities. |

If an install fails with a version "not found" right after a release, that version is probably younger than 7 days — wait, or pin the previous version.

## Workflow

1. Create a branch from `main`:
   ```sh
   git switch -c fix/vector2-normalize
   ```
2. Make a small, focused change. One pull request = one concern; unrelated refactors belong in their own PR.
3. Write commit messages with [Conventional Commits](https://www.conventionalcommits.org/):
   ```text
   fix(Vector2): keep the vector unchanged when normalizing a zero vector
   feat(Arrays): add groupBy
   test(randomNumber): mock Math.random in randomFloat tests
   docs: explain the UMD build in the README
   build(deps): update vitest to 5.1.2
   ```
   Mark a breaking change with `!` (`feat(Maths)!: ...`) and explain it in the commit body.
4. Open a pull request into `main` and fill in the template.

## Adding a function

1. **One file per function** (or per class) under the right namespace folder in `src/`: `src/Arrays/`, `src/DataStructures/`, `src/Maths/`, `src/Physics/`, `src/Strings/`, or directly in `src/` for top-level helpers.
2. **Export it**: add it to the namespace's `index.js` (for example `src/Arrays/index.js`); top-level helpers are exported from `src/main.js`. Namespaces are exported from `src/main.js` as a whole, so a function added to a namespace index needs no extra line there.
3. **Document it with JSDoc** — a one-line summary, `@param` for every parameter (real names, precise types such as `number[]` or `{x: number, y: number}`), `@returns`, and at least one `@example` whose output you actually ran. The JSDoc is both the [API documentation](https://201flaviosilva.github.io/utilidades/) and the source of the published TypeScript types, so it must stay accurate.
4. **Test it** in a file that mirrors the source path in `tests/` (for example `src/Arrays/chunk.js` → `tests/Arrays/chunk.test.js`). See the rules below.
5. **Check the generated types**: run `npm run types` and look at the matching file in `types/`.

## Writing tests

Tests use [Vitest](https://vitest.dev/) with globals enabled.

- Cover **both sides of every boundary** (empty input, one item, the limits, just outside them).
- Test **invalid input with the exact error**: `expect(() => fn(null)).toThrow(TypeError)` or the exact message.
- Use `it.each` / `describe.each` for classes of input instead of copy-pasted tests.
- Assert **mutation vs copy** explicitly: same reference (`toBe`) or a new one, and whether the original changed.
- Compare floats with `toBeCloseTo`, never `toBe`.
- Make randomness deterministic with `vi.spyOn(Math, "random").mockReturnValue(...)` and restore it in `afterEach` (`vi.restoreAllMocks()`).
- Use fake timers (`vi.useFakeTimers()`, `vi.setSystemTime()`) for anything time-based, and restore them with `vi.useRealTimers()`.
- **Known bugs**: when you find a bug you are not fixing, pin the **correct** behaviour with `it.fails("known bug: <short description>", ...)`. The suite stays green, and the test turns red when the bug is fixed — then switch it to `it`.
- **Never edit a test just to make it pass.** A red test is information: read both the test and the code.

A bug fix should come with a test that fails without the fix.

## Before opening the pull request

Run, from the repository root:

```sh
npm run lint
npm test
npm run coverage
npm run build
```

All four must pass (`npm run check` runs the dependency audit, lint, tests and build in one go). Then add a line to `CHANGELOG.md` under the **[Unreleased]** section (Added, Changed, Fixed or Breaking Changes), naming the function as `Namespace/function` — for example `` `Arrays/chunk` - ... ``.

## Dependencies

- Versions are **pinned exactly**; no `^` or `~` ranges.
- Only versions **published at least 7 days ago** (enforced by `.npmrc` and by Dependabot's cooldown).
- `npm run audit:deps` (`npm audit` + `npm audit signatures`) must pass.
- No dependency may require an install script.
- The library itself has **no runtime dependencies**; please keep it that way.

## Documentation

- **API docs**: generated from the JSDoc with `npm run jsdoc` (output in `docs/`, published to GitHub Pages from `main`). Never edit `docs/` by hand.
- **Guides** (getting started, Node.js usage, custom builds, development notes) live in the [wiki](https://github.com/201flaviosilva/utilidades/wiki).
- **README.md** is the short entry point; keep it in sync with the scripts in `package.json`.

## Questions

Open a [discussion-style issue](https://github.com/201flaviosilva/utilidades/issues) or reach out to [@201flaviosilva](https://github.com/201flaviosilva). Thanks again for helping!