import { platform } from "pkg";

// With customConditions: ["react-native"] and moduleSuffixes: [".native", ""],
// this import should resolve through:
//   1. pkg/index.native.ts (via react-native export condition) ✓ tsgo gets this right
//   2. pkg/src/util.native.ts (via moduleSuffixes in tsconfig.native.json) ✗ tsgo gets this wrong
//
// So `platform` should be "native", not "web".
const check: "native" = platform;
