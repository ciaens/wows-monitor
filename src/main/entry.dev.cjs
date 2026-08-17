// Dev-only entry (root package.json "main"). Electron >= 28 loads a non-.js entry
// through the ESM loader, which bypasses ts-node's require hook — so bootstrap
// from a CommonJS file and require the TypeScript entry from here.
// Production uses release/app/package.json -> dist/main/entry.js (webpack bundle).
require('./entry.ts');
