# DECISIONS — Decision Log

## Template

### YYYY-MM-DD — Title
**Context:** What situation led to this decision?
**Decision:** What was decided?
**Why:** Reasoning and alternatives considered
**Consequences:** Expected impact and trade-offs
**Links:** Related SPEC sections, issues, or docs

---

## Decisions

### 2026-03-04 — Governance System Implementation
**Context:** Project had scattered documentation and no clear authority order
**Decision:** Implemented SPEC/MVP/CHECKLIST/DECISIONS/IDEAS_BACKLOG system with npm scripts
**Why:** Needed single source of truth and consistent workflow for Kiro/Codex collaboration
**Consequences:** All product rules now centralized, config files clearly separated from requirements
**Links:** GOVERNANCE.md, package.json scripts

### 2026-03-04 — Wake Behavior Specification
**Context:** Conflicting implementations of voice/shake activation behavior
**Decision:** Voice and shake activation MUST open to front page, never directly to capture page
**Why:** User should see app state and choose action, not be forced into capture mode
**Consequences:** More intentional user flow, consistent with premium app experience
**Links:** SPEC.md Core User Flow section

### 2026-03-04 — Data Schema Conflict Identified
**Context:** SPEC.md uses `createdAt` but implementation uses `savedAt`
**Decision:** NEEDS RESOLUTION - not decided yet
**Why:** Discovered during compliance analysis, requires technical review
**Consequences:** Must be resolved before v1 release
**Links:** SPEC.md Open Questions section