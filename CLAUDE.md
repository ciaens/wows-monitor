# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

wows-monitor is an Electron + Angular 21 desktop app (with a secondary browser/PWA build) for World of Warships. It watches the game's `replays/tempArenaInfo.json`, uploads the match roster to a **closed-source centralized .NET API** (`https://api.wows-monitor.com`, see `configuration/appsettings.json`) and displays the player stats the API sends back over SignalR. Almost all business logic lives server-side; this repo is the client. Upstream is unmaintained since early 2024 (v1.3.4).

Working context for this checkout: the developer is on **Linux**, the goal is to get the app running natively on Linux, and the code has **not been audited yet — treat it as untrusted** (don't assume behaviour is benign because the tool is popular; verify before running anything that talks to the network or the filesystem). Local game install (Wine prefix):
- WGC exe: `/mnt/data-nvme/world-of-warships/drive_c/ProgramData/Wargaming.net/GameCenter/wgc.exe`
- Game dir to select in the app: `/mnt/data-nvme/world-of-warships/drive_c/Games/World_of_Warships` (contains `preferences.xml`, `bin/<build>/res/engine_config.xml`, `replays/`; region EU; replays are `CWD`-based and non-versioned)

## Commands

Toolchain: npm (`.npmrc` pins `@stewie/*` to a public Azure Artifacts feed — required for `@stewie/framework`, the maintainer's private Angular helper lib). Node 26 locally; `@types/node` 22.

**Dependency constraints (branch `upgrade/angular-22`, Aug 2026 — stack is Angular 21):**
- Stack: Angular 21.2 / TypeScript 5.9 / `@angular/build:application` (esbuild) / `@stewie/framework` **21.0.49** (entry points `/common`, `/auth`, `/translate`, `/translate-meta`, `/ssr`, `/timezone`; the root entry exports nothing) / `@jsverse/transloco` 8 / **PrimeNG 21.1.9** (+`@primeuix/themes` 2, design-token preset in `common-providers.ts`).
- **PrimeNG must stay ≤ 21.1.9**: PrimeNG 22 switched from MIT to the PrimeUI license (`@primeui/license-manager`) — without a registered key it logs `[PrimeUI] invalid license` and injects a permanent banner. PrimeNG 21 pins Angular to ^21, hence Angular 21 rather than 22 (framework 22.0.1 would otherwise be a drop-in: same entry points).
- `@stewie/framework` peer/API notes: it imports `radash` without declaring it (kept in devDependencies); APIs removed after 17 are ported in `src/renderer/app/shared/framework-compat/` (enum helpers, `StDatePipe`, `LastUrlService`, `APP_STABLE_SERVICE`, `InputObservable`, `ShowOnDirective`, 17-style `ScrollService`/`DynamicDialogService`, `MessageWrapperService`). Form controls expose `control.$.value` (Observable) / `control._.disabled()` (Signal) instead of 17's `value$`/`disabled$()`.
- Electron is `43.4.0` (Node 24 inside) — keep `electron-builder.json#electronVersion` in sync; `electron-builder` 26, `electron-updater` 6.8, `fast-xml-parser` 5. Dev entry is `src/main/entry.dev.cjs` (Electron ≥28 loads a non-`.js` entry through the ESM loader, bypassing ts-node). `src/main/tsconfig.json` uses `bundler` resolution (needed for the framework's `exports` map) with a `ts-node` override back to CommonJS for the dev loop; ts-loader in `webpack/*.ts` is pinned to that tsconfig.
- `showdown` (changelog markdown) has unfixed advisories and is the only remaining `npm audit` finding.
- npm 12 blocks install scripts not on its allowlist; the only ones that matter here are `electron` (binary download) and `esbuild` — check `npm install-scripts ls` if `npx electron --version` fails after `npm ci`.

```sh
npm ci                                  # install (root package.json = dev deps; release/app/package.json = packaged app manifest)

# Desktop dev — three long-running processes:
npm run electron:preload:start          # webpack --watch → release/app/dist/main/preload.js (must exist before main starts)
npm run electron:renderer:serve         # ng serve on http://localhost:4200 (desktop-dev config, uses appsettings.Development.json)
npm run electron:main:start             # electronmon + ts-node running src/main/entry.ts (NODE_ENV=development, DevTools open, Alt+F6 forces re-read of tempArenaInfo.json)

# Desktop production build / package
npm run electron:build                  # clean + webpack main/preload + ng build → release/app/dist/{main,renderer}
npm run electron:package:l              # build + electron-builder → release/build/wows-monitor-setup-<v>.{deb,pacman} (+ linux-unpacked/); first run downloads fpm/7zip/Electron zip. Version comes from release/app/package.json
npm run electron:package:builder:l      # electron-builder only (skip rebuild)

# Browser (PWA + express host, what the Dockerfile builds)
npm run browser:watch                   # ng web-dev watch → dist/browser
npm run browser:build                   # web-prod + src/server webpack → dist/browser, dist/server

# Codegen / i18n
npm run generate-client                 # regenerate src/renderer/app/generated from the API's swagger at http://localhost:5080 (angular-generator.json) — needs the private API running locally
npm run translate-extract               # transloco-keys-manager extract → src/renderer/i18n/en.json (review the diff: it reshapes/prunes keys; needs `prettier` installed to format)
```

There is **no test runner and no lint config** in this repo (schematics set `skipTests: true`; no karma/jest/eslint). Type-checking is the only automated check: `npx tsc --noEmit -p src/main/tsconfig.json` for the main process, `ng build` for the renderer (strict templates on).

Version string is hard-coded in four places and bumped by hand together: `README.md`, `release/app/package.json`, `src/main/logging/setup-logging.ts`, `src/renderer/common-providers.ts` (`APP_VERSION`).

## Architecture

### Three processes, one typed IPC surface

```
src/main/      Electron main (Node)  ── ipcMain ──┐
src/preload/   contextBridge  ─── window.electronApi ─┤  (contextIsolation: true)
src/renderer/  Angular 21 standalone app ─────────────┘
src/server/    express host for the browser build only (not part of the desktop app)
```

- `src/preload/preload.ts` is the **single source of truth for IPC**. It exposes `electronApi = { actions, functions, events }` and exports the derived types (`ActionChannels`, `FunctionChannels`, `EventChannels`, …). `src/main/electron-api-proxy.ts` (`ElectronApiProxy`) and `src/renderer/app/services/electron/electron-api.service.ts` both type against it. To add a channel: add it to `preload.ts`, wire it in main (`apiProxy.actions.x$.subscribe` for fire-and-forget `send`, `apiProxy.handleFunction` for `invoke`, `apiProxy.sendEvent` for main→renderer), then consume via `ELECTRON_API` in the renderer.
- Main-process handlers are one file each under `src/main/handlers/` and are all registered in `src/main/main.ts:bootstrapInternal`.
- Main reads the app config by **executing JS in the renderer** (`WindowManager.getConfig()` → `localStorage.getItem("config")`); config is owned by the renderer's `SettingsService` and mirrored to the API when the user is logged in with sync enabled.
- `src/main/paths.ts` (dev: loads `http://localhost:4200`, preload from `release/app/dist/main`) is swapped for `paths.production.ts` by a webpack alias in `webpack/webpack.config.prod.ts`. Main is bundled by webpack with `release/app/package.json` dependencies as externals; renderer by Angular CLI (`angular.json`, project `app`, `sourceRoot: src/renderer`, output `release/app/dist/renderer`).

### Match-detection data flow (the core loop)

1. Renderer `DirectoryService` (`services/electron/directory.service.ts`, provided per-route in `components/main/main.routes.ts`) watches `settings.selectedDirectory`, fetches `GameVersionApiService.get()` and sends `directoryChanged({path, versions})`.
2. Main `DirectoryHandler` (`handlers/directory-handler.ts`) resolves the game layout: `preferences.xml` → region (`<active_server>`), `bin/<folderVersion>/res/engine_config.xml` (+ `res_mods` override) → `replays.pathBase` (`CWD` | `EXE_PATH`), `dirPath`, `versioned`. Falls back to the highest-numbered `bin/` folder when the API has no version. Emits `directoryStatus`.
3. Main polls `tempArenaInfo.json` mtime every 5 s (and `preferences.xml` every 1 s for region/version changes); on change parses it (`dateTime` is `dd.MM.yyyy HH:mm:ss`, `matchGroup` string → enum) and emits `infoFileUpdated(ArenaInfo)`.
4. Renderer `StatsService` de-dups by roster hash, attaches a gateway token, and POSTs to `StatsApiService.sendStats` (`/stats`).
5. Results arrive over SignalR: `GatewayService` (extends generated `hubs/gateway-base-service.ts`, hub at `${API_URL}/hub?host=true|false`) → `match$` → monitor UI. The gateway also does host↔client pairing (desktop = host, browser build = client via `connect/:token`) and remote config push.

`directory-testing/` holds fake game directories (`normal`, `versioned`) you can select in the app during development.

### Desktop vs. web build

Same Angular app, two entry points selected by Angular configuration: `main.desktop.ts` (`desktop-dev`/`desktop-prod`, bootstraps only after `electronApi.getEnvState()`) vs `main.web.ts` (`web-dev`/`web-prod`, service worker, config from server middleware). Platform-specific implementations live in `services/electron/*` vs `services/browser/*` and are bound in the respective `main.*.ts` via `provide*` helpers; shared providers in `src/renderer/common-providers.ts`. `IS_DESKTOP` / `IS_WINDOWS` / `IS_PORTABLE` tokens (`app/tokens.ts`) plus `*isDesktop`/`*isBrowser`/`*isWindows` structural directives gate UI.

### Generated code and framework lib

- `src/renderer/app/generated/**` is produced by `generate-angular` from the API's OpenAPI — models, enums, `*ApiService`s, reactive `*.form.ts` classes (`AppConfigForm` is the settings model), and the SignalR base service. Don't hand-edit; the API itself is not in this repo, so regeneration is normally impossible — treat these files as fixed contracts.
- `@stewie/framework` supplies auth (`AUTH_SERVICE`/`JwtAuthService`), `MESSAGING` toasts, translate-meta, form base classes, `API_URL`/`APP_URL` tokens, `StRoute`, etc. — import from its entry points (`@stewie/framework/common` etc.); look in `node_modules/@stewie/framework/types` when a symbol isn't found locally, and in `src/renderer/app/shared/framework-compat` for the ported 17 APIs. Translations are transloco (`| transloco`, `TranslocoService`, loaders `ElectronTranslateLoader` over IPC / `BrowserTranslateLoader` via `/i18n/:lang`).
- Path aliases (`src/renderer/tsconfig.json`): `@generated/*`, `@shared/*`, `@services/*`, `@interfaces/*`, `@components/*`, `@models/*`. Main-process code imports renderer types directly by relative path (`../../renderer/app/generated/...`) — types only.

### Linux-relevant facts

- `isWindows` (`src/main/consts.ts`) controls: frameless window + custom `TitlebarComponent`, `.ico` vs `.png` icon, the maximized-bounds fudge in `WindowStateManager`, and **auto-update** — `ElectronUpdateService` only auto-checks when `isWindows`; `electron-updater` is configured with a `generic` provider at `https://api.wows-monitor.com/releases` and `verifyUpdateCodeSignature: false`. Portable mode (`PORTABLE_EXECUTABLE_DIR`) disables updates entirely.
- User data (config is in renderer localStorage, `windowstate.json`, `logs/logs.log` bunyan JSON) lives in Electron `userData` → `~/.config/wows-monitor` on Linux. `log-parser.mjs` pretty-prints those logs but defaults to `%APPDATA%`; pass the path explicitly.
- `electron-builder.json` Linux targets: `deb` + `pacman`; CI (`.pipelines/linux.yml`) builds inside `electronuserland/builder`. Windows-only Electron APIs (`setAppUserModelId`, tray) are called unconditionally — harmless but note when debugging.
- The `x-app-platform` header sent to the API is `windows` or `linux` (`services/app-version.interceptor.ts`); the API may gate behaviour on it.

### Security posture (audited Aug 2026 — full report in the git-ignored `plans/audit-report.md`)

Hardening applied on top of upstream; keep these invariants when touching main/preload:
- `getDeviceId` is a random per-install UUID persisted in `userData/device-id.json` (`src/main/device-id.ts`), **not** the machine id.
- `src/main/helper-functions/url-helpers.ts`: only http(s) URLs may reach `shell.openExternal`; the main window refuses `will-navigate`/`will-redirect` away from its own page (`isAppUrl`); `window.open` is only allowed for the API origin (auth popups, `contextIsolation: true`), everything else is opened externally + denied.
- Screenshot handler takes the target folder from the saved config, not from IPC, and only writes `basename(fileName)` ending in `.png`; clipboard uses the default (CLIPBOARD) buffer, not `'selection'`.
- Updater IPC is short-circuited in main unless Windows + non-portable + production (`update-handler.ts`).
- Changelog markdown (showdown, unsanitised) goes through Angular's sanitizer — do not reintroduce `bypassHtml`/`bypassSecurityTrustHtml` on API-supplied content.
- Still by design: every uploaded `ArenaInfo` contains all player names/ship IDs of the current match; the API can push settings (incl. paths) when sync is on; `index.html` loads Google Fonts and has no CSP; `src/server/run-server.ts` sets `NODE_TLS_REJECT_UNAUTHORIZED=0` (browser-host server only).
