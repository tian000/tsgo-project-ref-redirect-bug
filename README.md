# tsgo project reference redirect bug reproduction

Minimal reproduction for a `tsgo` bug where the project reference redirect selects the wrong tsconfig when a file belongs to multiple sub-projects within a composite project.

## Setup

```bash
# node_modules symlink is already committed
# No npm install needed
```

## Reproduce

```bash
# tsc — passes (correct behavior)
tsc -b tsconfig.json

# tsgo — fails (bug)
tsgo -b tsconfig.json
# app.ts(9,7): error TS2322: Type '"web"' is not assignable to type '"native"'.
```

## What's happening

The consumer (`app.ts`) imports from `pkg` with `customConditions: ["react-native"]`. The package has:
- `tsconfig.json` (web) — `include: ["**/*"]`, no `customConditions`
- `tsconfig.native.json` (native) — `customConditions: ["react-native"]`, `moduleSuffixes: [".native", ""]`

Both tsconfigs include `index.native.ts` (the web one via `**/*` glob).

**tsgo** resolves the entry point correctly (`index.native.ts` via `react-native` export condition), but then uses `tsconfig.json` (web) as the project reference redirect for internal imports — so `./src/util` resolves to `util.ts` instead of `util.native.ts`.

**tsc** correctly uses `tsconfig.native.json`'s compiler options for `index.native.ts`'s internal imports.

## Versions

- `@typescript/native-preview` 7.0.0-dev.20260314.1
- `typescript` 5.5.4
