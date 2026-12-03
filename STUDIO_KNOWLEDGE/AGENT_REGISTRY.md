# ANIMATION_STUDIO — Agent Registry

- **Document Version:** `v0.2.4`
- **Last Updated:** 2026-12-03
- **Discovery Directory:** `.agents/agents/`

> **Operational Honesty Rule:** An agent is **NOT** operational until its definition file exists in `.agents/agents/`, passes validation, and has been tested in a real invocation. Currently, `brian` is `configured` (`tested: false`, awaiting Executive Producer fresh-session verification), `content-strategist` (`TSK-2026-006`, `TSK-2026-007`), `scriptwriter` (`TSK-2026-008`), and `visual-scriptwriter` (`TSK-2026-009`) are `operational` (`tested: true`), and the remaining 3 specialist subagents remain `not_configured`.

---

## 1. Studio Roster & Readiness Matrix

| Agent ID | Display Role | Tier | Model Config | Reports To | Config File | Status | Tested |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `brian` | Brian (Studio Orchestrator) | Primary Agent | `inherit` (Gemini Hydrogen Session Primary) | Executive Producer | `.agents/agents/brian.md` | `configured` | `false` |
| `content-strategist` | Content Strategist | Specialist Subagent | `inherit` (Gemini Hydrogen) | Brian | `.agents/agents/content_strategist.md` | `operational` | `true` |
| `scriptwriter` | Scriptwriter | Specialist Subagent | `inherit` (Gemini Hydrogen) | Brian | `.agents/agents/scriptwriter.md` | `operational` | `true` |
| `visual-scriptwriter` | Visual Scriptwriter | Specialist Subagent | `inherit` (Gemini Hydrogen) | Brian | `.agents/agents/visual_scriptwriter.md` | `operational` | `true` |
| `animation-producer` | Animation Producer | Specialist Subagent | `inherit` (Gemini Hydrogen) | Brian | `.agents/agents/animation-producer.md` *(planned)* | `not_configured` | `false` |
| `audio-video-editor` | Audio & Video Editor | Specialist Subagent | `inherit` (Gemini Hydrogen) | Brian | `.agents/agents/audio-video-editor.md` *(planned)* | `not_configured` | `false` |
| `qa-specialist` | QA Specialist | On-Demand Specialist Subagent | `inherit` (Gemini Hydrogen) | Brian | `.agents/agents/qa-specialist.md` *(planned)* | `not_configured` | `false` |

---

## 2. Antigravity Custom Agent Technical Specification

Based on verified Google Antigravity customization discovery rules:

1. **Discovery Paths (One Level Deep):**
   - `.agents/agents/<name>.md` **or** `.agents/agents/<name>/agent.md`
   - Do **not** place `README.md`, notes, or documentation files directly inside `.agents/agents/`, as Antigravity scans `.md` files inside `agents/` as custom agent definitions.
2. **Required & Policy-Aligned YAML Frontmatter:**
   - `name`: lowercase kebab-case agent ID (matches table above)
   - `description`: concise routing description for planner/orchestrator delegation
   - `subagent`: `true` for all 6 specialists (`false` if a primary-only profile is created)
   - `mainAgent`: `false` for all 6 specialists (ensuring only Brian acts as the primary studio agent)
   - `model`: `inherit` (mandatory across all specialists; never `flash`, `pro`, Neon, or Carbon)
   - `tools`: explicit allowlist of exact Antigravity tool names (`read_file`, `edit_file`, `write_file`, `run_command`, `search_web`, `send_message`, etc.)
   - `commandExecutionPolicy`: `sandbox` (recommended default unless explicitly approved otherwise)
3. **Known Antigravity Constraint (Tool Validation):**
   - Antigravity documentation notes a known issue where an unmapped or misspelled tool name in `tools` can cause a subagent to hang. Every future agent file MUST verify exact native tool names and undergo a smoke test before being marked `operational`.

---

## 3. Planned Role Contracts (Design Blueprint & Phase 2 Status)

*Note: In Phase 2, only `brian` (`.agents/agents/brian.md`) has been authored (`configured`, `tested: false`). All 6 specialist subagent prompts remain intentionally deferred to Phase 3+.*

### 3.1 `brian` — Primary Agent & Studio Orchestrator
- **Status:** `configured` (`tested: false`) — defined in `.agents/agents/brian.md` with `mainAgent: true`, `subagent: false`, `model: inherit`, `commandExecutionPolicy: sandbox`, and a verified least-privilege allowlist (`read_file`, `write_file`, `edit_file`, `run_command`, `manage_task`, `search_web`, `invoke_subagent`, `send_message`, `manage_subagents`, `ask_question`, `update_focus`, `update_steps`). Intentionally excluded in Phase 2: `define_subagent`, `schedule`, `run_workflow`, `swarm`, `search_marketplace`, `list_plugin_accounts`.
- **Responsibility:** Single point of contact for the Executive Producer; decomposes goals, assigns tasks to specialists once operational, enforces `AGENTS.md` and `STUDIO_CHARTER.md`, updates `OPERATIONS/*`, escalates major decisions, and generates `REPORTS/DAILY/YYYY-MM-DD.md`.
- **Cannot:** Bypass Executive Producer approval on strategic, financial, legal, reputational, or irreversible actions; override model policy away from Gemini Hydrogen; operate outside `ANIMATION_STUDIO/`.

### 3.2 `content-strategist` — Specialist Subagent
- **Planned Inputs:** Project brief, audience/channel goals, historical performance notes.
- **Planned Outputs:** Concept briefs, episode angles, series arcs, topic validation notes (Markdown).
- **Reports To:** Brian.

### 3.3 `scriptwriter` — Specialist Subagent
- **Planned Inputs:** Approved concept brief, research notes, target duration/tone constraints.
- **Planned Outputs:** Spoken/narrative scripts with explicit version tags (`_v01_draft.md`, etc.).
- **Reports To:** Brian.

### 3.4 `visual-scriptwriter` — Specialist Subagent
- **Planned Inputs:** Approved script, visual style notes, scene pacing requirements.
- **Planned Outputs:** Scene-by-scene visual script / storyboard specification (shot framing, transitions, visual cues, text overlays, timing).
- **Reports To:** Brian.

### 3.5 `animation-producer` — Specialist Subagent
- **Planned Inputs:** Approved script + visual script, approved local rendering toolchain.
- **Planned Outputs:** Animation scene assets/source code and rendered motion clips (local workspace only).
- **Reports To:** Brian.

### 3.6 `audio-video-editor` — Specialist Subagent
- **Planned Inputs:** Rendered animation clips, narration/audio tracks, timing spec.
- **Planned Outputs:** Assembled audio/video edit, loudness/sync pass, captions/subtitles, and export package.
- **Reports To:** Brian.

### 3.7 `qa-specialist` — On-Demand Specialist Subagent
- **Planned Inputs:** Any stage deliverable (script, visual script, animation render, final edit) plus relevant `PRODUCTION_STANDARDS.md` checklist.
- **Planned Outputs:** Pass/Fail audit report with concrete defect list and pass criteria; never silently rewrites master deliverables without Brian's routing.
- **Reports To:** Brian.

---

## 4. Readiness Gate Checklist (For Phase 2+)

Before updating any agent's `Status` from `not_configured` / `configured` to `operational`:
1. Create `.agents/agents/<agent-id>.md` with exact verified `tools` and `model: inherit` (`mainAgent: true`, `subagent: false` for primary agent `brian`; `mainAgent: false`, `subagent: true` for all 6 specialists).
2. Verify discovery via Antigravity (`/agents`, agent selector, or project customizations view).
3. Run a runtime smoke test: for `brian`, verify launching a primary session on Gemini 4 Hydrogen and validating sandboxed workspace operations; for specialists, run a bounded smoke test via `invoke_subagent` with `Model: "inherit"` and verify clean completion and deliverable return to Brian.
4. Update this registry (`Status: operational`, `Tested: true`) and log activation in `OPERATIONS/DECISION_LOG.md`.
