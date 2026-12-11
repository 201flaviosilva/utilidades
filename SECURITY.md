# Security Policy

## Supported versions

Only the latest published release line receives security fixes.

| Version | Supported |
| ------- | --------- |
| 2.x     | Yes       |
| 1.x     | No        |

Version 1.x no longer receives fixes. Please upgrade to 2.x — see the [migration guide](https://github.com/201flaviosilva/utilidades/wiki/Migrating-to-v2).

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Report it privately through GitHub's private vulnerability reporting:

**https://github.com/201flaviosilva/utilidades/security/advisories/new**

Please include:

- the affected version (`npm ls utilidades`) and environment (Node.js or browser, bundler);
- the affected function or file;
- a description of the impact (for example prototype pollution, denial of service, code execution);
- a minimal proof of concept or steps to reproduce;
- any suggested fix, if you have one.

## What to expect

This is a project maintained in spare time, so responses are **best effort** and there is no guaranteed response time. The maintainer will:

1. acknowledge the report as soon as possible;
2. confirm whether it is a vulnerability and agree a fix with you in the private advisory;
3. publish a fixed release and a GitHub Security Advisory, crediting you unless you prefer to stay anonymous.

Please give a reasonable amount of time for a fix before disclosing the problem publicly.

## Scope

In scope:

- the library source in `src/`;
- the published npm package [`utilidades`](https://www.npmjs.com/package/utilidades) (`dist/` and `types/`).

Out of scope: the documentation site, example projects, and vulnerabilities in development-only tools that do not reach the published package (report those upstream; we will update the pin).

## Supply-chain measures

The package has no runtime dependencies. For the development toolchain:

- every dependency is **pinned to an exact version** in `package.json` and `package-lock.json`;
- `.npmrc` only installs versions published **at least 7 days ago**, **blocks dependency install scripts**, and forbids git dependencies;
- CI installs with `npm ci --ignore-scripts` and runs `npm audit` and `npm audit signatures` (registry signature verification) on every build;
- Dependabot proposes updates with a 7-day cooldown;
- GitHub CodeQL (security-extended queries) analyses the source on every push, pull request and weekly;
- GitHub Actions are pinned to full commit SHAs and kept up to date by Dependabot;
- releases are published to npm from GitHub Actions with npm trusted publishing and provenance, so each version can be traced to the commit and workflow that built it.