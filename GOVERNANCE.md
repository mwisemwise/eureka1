# GOVERNANCE — How this project is governed

## Authority Order
1) **SPEC.md** - Single source of truth for all rules and flows
2) **MVP.md** - Scope definition (what's in/out of v1)
3) **CHECKLIST.md** - Release gates (must pass before shipping)
4) **DECISIONS.md** - Decision log and rationale
5) **IDEAS_BACKLOG.md** - Future ideas (not requirements until promoted)

## Rules
- **If code conflicts with SPEC, code is wrong.**
- **Nothing in IDEAS_BACKLOG is built until promoted into MVP and/or SPEC.**
- **Changes to rules require SPEC update + DECISIONS entry.**
- **Config files (package.json, tauri.conf.json, capacitor.config.ts, manifest.json) are implementation.**
- **Product rules live only in SPEC/MVP/CHECKLIST.**
- **If a config change affects user behavior, it must be reflected in SPEC and logged in DECISIONS.**

## One-click open
**Primary:** Run `npm run open:governance`
**Fallback:** Run `npm run open:governance:help` for file list
**VS Code:** Terminal → Run Task → "Open Governing Docs"

## Config vs Product Rules
Config files contain implementation details (hotkeys, window sizes, build settings).
Product rules (user flows, validation, behavior) live only in governing docs.
This prevents "inventing requirements" based on seeing implementation details.