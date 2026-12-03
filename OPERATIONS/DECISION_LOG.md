# ANIMATION_STUDIO — Decision Log

- **Document Version:** `v0.4.0`
- **Last Updated:** 2026-12-03
- **ID Convention:** `DEC-YYYY-NNN`

This log records studio-level architectural, governance, and operational decisions, clearly separating **confirmed directives**, **reversible bootstrap decisions**, and **open decisions requiring Executive Producer approval**.

---

## Logged Decisions

### `DEC-2026-001` — Standalone `ANIMATION_STUDIO/` Workspace & Isolated Git Repository
- **Date:** 2026-12-02
- **Category:** Operational / Technical (Architectural)
- **Status:** `implemented_reversible`
- **Authority Basis:** Bootstrap task directive (`ANIMATION_STUDIO` workspace setup) + safety rule (*Do not delete or overwrite existing user files*).
- **Context:** Workspace inspection of `c:\Users\billy\.gemini\antigravity\scratch` found three existing folders: `keluarga-kok-bisa/` (an existing Remotion Shorts pipeline with its own `AGENTS.md`, `.agents/skills/`, `data/episodes.db`, and `docs/brian-blueprint.md`), `label_ng_generator/`, and `remotion-demo/`. None of these or the parent `scratch` folder contained a `.git` repository.
- **Decision:** Create `ANIMATION_STUDIO/` as an isolated sibling folder under `c:\Users\billy\.gemini\antigravity\scratch\ANIMATION_STUDIO\` and initialize a dedicated `.git` repository (`main` branch) at `ANIMATION_STUDIO/.git`.
- **Rationale:**
  1. Preserves all existing files in sibling folders untouched.
  2. Establishes an explicit Git repository boundary so Antigravity's customization scanner loads `ANIMATION_STUDIO/AGENTS.md` and `ANIMATION_STUDIO/.agents/agents/` cleanly without inheriting or colliding with sibling configurations.
  3. Implements the Git version control policy immediately without touching parent folders.

### `DEC-2026-002` — Gemini Hydrogen Enforcement via `model: inherit`
- **Date:** 2026-12-02
- **Category:** Governance / Model Policy
- **Status:** `confirmed_directive`
- **Authority Basis:** Executive Producer Model Policy directive.
- **Context:** Antigravity's `.agents/agents/*.md` YAML frontmatter `model` field accepts `inherit` (default), `flash`, or `pro` rather than literal model names like `Gemini 4 Hydrogen`, while `invoke_subagent` accepts `inherit`, `flash_lite`, `flash`, or `pro`.
- **Decision:** Standardize all future specialist subagent definitions on `model: inherit`, mandate `Model: "inherit"` on all `invoke_subagent` calls, prohibit `Neon`, `Carbon`, `flash`, `flash_lite`, `pro`, and `Orchestrator` mode, and rely on the primary session running **Gemini 4 Hydrogen**.
- **Addendum (2026-12-03):** `STUDIO_CHARTER.md v0.3.0` (Section 3) and `.agents/agents/brian.md` (Section 3.3) superseded the unverified platform-enum note above (`flash`/`pro`) to avoid claiming runtime enforcement or platform internals not directly confirmed. The binding studio policy remains unchanged: **Gemini Hydrogen** is the approved studio model, all specialists must use `model: inherit`, Brian preserves `Model: "inherit"` on `invoke_subagent` (unless a documented platform schema change requires Executive Producer review), independent model switching or `Orchestrator`/prohibited models remain forbidden, and any unverified runtime model state must be disclosed transparently.

### `DEC-2026-003` — Clean `.agents/agents/` Preparation Without Documentation Markdown Files
- **Date:** 2026-12-02
- **Category:** Operational / Technical (Antigravity Discovery Hygiene)
- **Status:** `implemented_reversible`
- **Authority Basis:** Antigravity customization discovery rules + Task 11 (*Prepare the `.agents/agents/` directory*).
- **Context:** Antigravity scans `.agents/agents/*.md` and `.agents/agents/*/agent.md` as custom agent definitions. Placing a `README.md` inside `.agents/agents/` risks scanner parse errors or unintended agent entries.
- **Decision:** Keep `.agents/agents/` containing only `.gitkeep` during Phase 1, and document the custom agent specification in `STUDIO_KNOWLEDGE/AGENT_REGISTRY.md`.

### `DEC-2026-004` — Zero-Database Local-First Storage Layout
- **Date:** 2026-12-02
- **Category:** Governance / Storage Policy
- **Status:** `confirmed_directive`
- **Authority Basis:** Executive Producer Storage Policy directive.
- **Decision:** Store all governance, knowledge, scripts, and daily reports in `.md`, operational state in `.json` (`PROJECT_TRACKER.json`, `TASK_TRACKER.json`), expenses in `.csv` (`EXPENSE_LOG.csv`), and revisions in local `.git`. No database servers or paid cloud infrastructure are used.

### `DEC-2026-005` — Phase 2 Primary Agent Implementation for Brian (`brian.md`)
- **Date:** 2026-12-02
- **Category:** Operational / Technical (Agent Architecture & Least Privilege)
- **Status:** `implemented_pending_verification`
- **Authority Basis:** Executive Producer Phase 2 directive (*Implement Brian, the Studio Manager*).
- **Context:** Antigravity custom agents in `.agents/agents/<name>.md` use YAML frontmatter (`name`, `description`, `model`, `mainAgent`, `subagent`, `commandExecutionPolicy`, `tools`). Active runtime verification confirmed the current tool names (`read_file`, `write_file`, `edit_file`, `run_command`, `manage_task`, `search_web`, `invoke_subagent`, `send_message`, `manage_subagents`, `ask_question`, `update_focus`, `update_steps`), whereas legacy names (`view_file`, `write_to_file`, `replace_file_content`) are retired and unverified tool names can hang execution. Antigravity frontmatter also does not enforce path-level filesystem ACLs or independent per-subagent `thinking_level` settings.
- **Decision:**
  1. Implement `.agents/agents/brian.md` with `name: brian`, `mainAgent: true`, `subagent: false`, `model: inherit`, `commandExecutionPolicy: sandbox`, and a least-privilege allowlist of the 12 verified native tools required for orchestration, operations management, research, and sandboxed technical checks.
  2. Intentionally exclude `define_subagent`, `schedule`, `run_workflow`, `swarm`, `search_marketplace`, and `list_plugin_accounts` in Phase 2 to prevent unapproved dynamic subagents, automated cron creation, or external plugin/account actions.
  3. Keep all 6 specialist subagent definitions deferred to Phase 3 (`TSK-2026-003`), keeping Brian `configured` (`tested: false`) until Executive Producer runtime verification.
  4. Document that strict workspace path containment depends on Antigravity platform configuration (`Non-Workspace File Access: deny` + `Terminal Sandbox`) in addition to prompt boundaries.

### `DEC-2026-006` — Formalize `ANIMATION_STUDIO` Channel Strategy (`CHANNEL_STRATEGY.md`)
- **Date:** 2026-12-02
- **Category:** Strategic (Approved Executive Producer Directive)
- **Status:** `confirmed_directive`
- **Authority Basis:** Executive Producer Phase 2.5 strategic directive.
- **Decision:**
  1. Formalize the approved `ANIMATION_STUDIO` channel identity in `STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md` and align `STUDIO_KNOWLEDGE/STUDIO_CHARTER.md` (`v0.2.0`):
     - **Niche:** Animated Engineering
     - **Positioning:** *"Understanding How the World Works"*
     - **Coverage & Priority:** Hybrid Engineering, with **Mechanical & Automotive** as primary editorial focus
     - **Audience:** Curious general audience (not exclusively engineers or technical professionals)
     - **Visual Direction:** Hybrid (selected per topic's storytelling and explanatory needs; no single rendering pipeline locked yet)
     - **Initial Language:** English *(subject to future validation)*
     - **Deferred Scope:** History and historical storytelling are explicitly deferred and excluded from active initial production.
  2. Treat initial content pillar allocations (50% Mechanical & Automotive, 25% Everyday Engineering, 15% Industrial Engineering & Automation, 10% Science Behind Technology) and short-form-first distribution (Shorts before long-form) as experimental hypotheses subject to real production data.
  3. Confirm the channel is **not** launched or monetized, and no specialist agents or production assets were created in this phase.
- **Addendum (2026-12-03):** Following Executive Producer updates and Phase 2 closure synchronization, the active canonical documents governed by this decision are `STUDIO_KNOWLEDGE/STUDIO_CHARTER.md v0.3.0` (updated `2026-12-03` with Model Policy & Runtime Verification in Section 3) and `STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md v0.2.1` (updated to `v0.2.0` on `2026-12-03` with Topic Scoring System and Performance Measurement Framework, and patched to `v0.2.1` on `2026-12-03` to remove duplicate Visual Scriptwriter/Animation Producer bullets in Section F). All approved strategic decisions remain unchanged.

### `DEC-2026-007` — Phase 2 Closure: Production Standards Synchronization (`PRODUCTION_STANDARDS.md v0.2.0`)
- **Date:** 2026-12-03
- **Category:** Operational / Technical (Documentation Synchronization)
- **Status:** `implemented_reversible`
- **Authority Basis:** Executive Producer Phase 2 Closure authorization.
- **Context:** Smoke test `BRIAN-SMOKE-TEST-001` identified drift between `PRODUCTION_STANDARDS.md v0.1.0` (6 sequential stages, 6 daily report items) and `.agents/agents/brian.md` (10-stage dependency-aware pipeline with parallel visual/audio branches, handoff verification records, and 11-section daily reports).
- **Decision:** Update `STUDIO_KNOWLEDGE/PRODUCTION_STANDARDS.md` to `v0.2.0` to synchronize the 10-stage dependency-aware pipeline (preserving Stage 5 parallel Visual & Audio branches and single-orchestrator reporting), handoff acceptance records, and the 11-section daily report specification while keeping unresolved tech stack choices (`A-002`) unlocked and deferring specialist creation to Phase 3.

### `DEC-2026-008` — Quality-First Duration Policy, General-Audience Comprehension & Scriptwriter Quality Gate
- **Date:** 2026-12-03
- **Category:** Strategic / Editorial & Production Standards
- **Status:** `confirmed_directive`
- **Authority Basis:** Executive Producer directive updating `ANIMATION_STUDIO` duration and storytelling standards.
- **Decision:**
  1. Establish the **Quality-First Duration Policy**: `60–120 seconds` is a flexible target range, not a rigid rule; scripts may run shorter or longer for narrative completeness and clarity; never cut vital explanation or pad narration solely to match a clock target; respect the `180-second` technical ceiling for YouTube Shorts, and escalate topics needing `>180 seconds` to long-form consideration.
  2. Mandate general-audience conversational spoken clarity (zero assumed engineering background, simple first-use explanation of technical terms, splitting dense multi-concept sentences).
  3. Standardize responsible use of everyday analogies as comprehension aids (never equating an analogy with the literal mechanism where differences exist, stating limitations concisely when relevant).
  4. Enforce the 7-point **Scriptwriter Quality Gate** prior to Brian review, while keeping TTS performance metadata strictly separate from canonical spoken dialogue.
  5. Synchronize `STUDIO_KNOWLEDGE/STUDIO_CHARTER.md` (`v0.4.0`), `STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md` (`v0.3.0`), `STUDIO_KNOWLEDGE/PRODUCTION_STANDARDS.md` (`v0.3.0`), and `.agents/agents/scriptwriter.md`.

### `DEC-2026-009` — Remotion Toolchain Approval (`ANIMATION_STUDIO/remotion/`, Free License)
- **Date:** 2026-12-03
- **Category:** Strategic / Technical & Legal (Licensing)
- **Status:** `confirmed_directive`
- **Authority Basis:** Executive Producer explicit approval following Brian's Decision Brief.
- **Decision:**
  1. Confirm `ANIMATION_STUDIO` currently operates as a **1-person solo studio**, qualifying for the **Remotion Free License (`$0`)** under `remotion.dev` terms.
  2. Isolate Remotion inside `ANIMATION_STUDIO/remotion/` (keeping studio governance root clean and covered by `.gitignore`'s `node_modules/` rule).
  3. Approve full Remotion + Three.js package installation (`remotion`, `@remotion/cli`, `@remotion/player`, `@remotion/three`, `@remotion/captions`, `@remotion/media-utils`, `three`, `@react-three/fiber`, `react`, `react-dom`, `typescript`, and `@types/*`).
- **Implementation Note:** Initial `npm install` inside the sandboxed terminal failed with `ENOTFOUND registry.npmjs.org` (`TSK-2026-010` marked `blocked` pending EP local execution or explicit `BypassSandbox` network permission).

---

## Pending Decisions (Awaiting Executive Producer Approval)

| Pending Item | Category | Why Approval Is Required | Impact |
| :--- | :--- | :--- | :--- |
| **Phase 2 Brian Runtime Verification** (`TSK-2026-002`) | Operational (Acceptance Test) | `BRIAN-SMOKE-TEST-001` passed with limitations (`2026-12-03`), but launching a fresh session directly as custom agent `brian`, verifying 12-tool scoping, and checking `Non-Workspace File Access: deny` + `Terminal Sandbox` require manual Executive Producer verification. | Promotes `brian` from `configured` (`tested: false`) to `operational` (`tested: true`). |
| **Phase 3 Specialist Subagent Authoring** (`TSK-2026-003`) | Strategic / Operational | Defines the 6 autonomous specialist roles and tool permissions inside `.agents/agents/`. | Enables multi-agent production pipeline delegation after testing. |
| **Animation & Audio Toolchain Selection** | Strategic / Technical (and Financial if paid) | Must confirm local free/OSS tools (e.g., Remotion, Blender, FFmpeg, local TTS) vs. whether any existing sibling assets (`keluarga-kok-bisa`, `remotion-demo`) should remain separate or be referenced. | Unblocks `animation-producer` and `audio-video-editor` specifications. |
| **Daily Report Trigger & Timezone** | Operational | Confirm whether `REPORTS/DAILY/YYYY-MM-DD.md` is generated on-demand or via a recurring schedule, and confirm studio timezone (assumed `UTC+07:00`). | Standardizes daily reporting cadence. |
| **Git Author Configuration & Initial Commit** | Operational | `git config user.name` and `user.email` are not configured globally in this environment. | Required before committing Phase 1 files to `ANIMATION_STUDIO/.git`. |
