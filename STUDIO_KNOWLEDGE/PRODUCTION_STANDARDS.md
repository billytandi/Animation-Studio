# ANIMATION_STUDIO — Production Standards

- **Document Version:** `v0.3.0`
- **Last Updated:** 2026-12-03
- **Scope:** Identifiers, versioning, file formats, pipeline gates, handoffs, and daily report standards.

---

## 1. Explicit Identifier Conventions

All studio entities MUST use deterministic, collision-free IDs:

| Entity | Pattern | Example | Storage Location |
| :--- | :--- | :--- | :--- |
| **Project** | `PRJ-YYYY-NNN` | `PRJ-2026-001` | `OPERATIONS/PROJECT_TRACKER.json`, `PROJECTS/PRJ-2026-001_<slug>/` |
| **Task** | `TSK-YYYY-NNN` | `TSK-2026-001` | `OPERATIONS/TASK_TRACKER.json` |
| **Decision** | `DEC-YYYY-NNN` | `DEC-2026-001` | `OPERATIONS/DECISION_LOG.md` |
| **Expense** | `EXP-YYYY-NNN` | `EXP-2026-001` | `OPERATIONS/EXPENSE_LOG.csv` |
| **Daily Report** | `YYYY-MM-DD` | `2026-12-02.md` | `REPORTS/DAILY/2026-12-02.md` |

Rules:
- Never reuse retired or deleted IDs.
- Project slugs use lowercase `kebab-case` ASCII (`^[a-z0-9-]+$`), e.g., `PROJECTS/PRJ-2026-001_pilot-explainer/`.

---

## 2. Version Naming Conventions

### 2.1 Studio Governance & Schema Versions
- Use Semantic Versioning `vMAJOR.MINOR.PATCH` (for example, `v0.1.0` for initial bootstrap).
- `MAJOR`: Breaking changes to schema, charter authority, or studio hierarchy (requires Executive Producer approval).
- `MINOR`: Backwards-compatible additions to standards, templates, or agent definitions.
- `PATCH`: Typo fixes, clarifications, or non-structural updates.

### 2.2 Production Deliverable Versions
Use explicit zero-padded revisions plus lifecycle stage:

```text
<PROJECT_ID>_<deliverable-type>_v<NN>_<stage>.<ext>
```

Allowed `<stage>` values:
- `draft` — Work in progress by specialist
- `review` — Submitted to Brian / QA Specialist
- `rework` — Returned for revision after feedback
- `approved` — Accepted by Brian (or Executive Producer where required)
- `final` — Locked master deliverable

Examples:
- `PRJ-2026-001_concept_v01_draft.md`
- `PRJ-2026-001_script_v02_approved.md`
- `PRJ-2026-001_visual-script_v01_review.md`
- `PRJ-2026-001_cut_v01_final.mp4`

Rules:
- Never name files `final_v2`, `new_final`, or `latest`. Increment `v01`, `v02`, `v03` monotonically.
- Never overwrite an `approved` or `final` deliverable without Executive Producer approval (irreversible change guard).

---

## 3. File Format & Storage Standards

1. **Markdown (`.md`):** UTF-8, LF or repo-consistent line endings, clear headings, explicit status and version metadata at top (except root `AGENTS.md`, which follows Antigravity plain-Markdown rule restrictions without frontmatter).
2. **JSON (`.json`):** Valid UTF-8 JSON (no comments, no trailing commas), 2-space indentation, explicit `schema_version` and `last_updated` fields.
3. **CSV (`.csv`):** UTF-8 RFC-4180 CSV with header row. `OPERATIONS/EXPENSE_LOG.csv` header:
   `expense_id,date,project_id,category,vendor_or_tool,description,amount,currency,approval_status,approved_by,decision_ref,notes`
4. **Git:** Commit only clean, non-secret workspace files (`AGENTS.md`, `STUDIO_KNOWLEDGE/`, `OPERATIONS/`, `REPORTS/`, approved project specs). Keep secrets out of Git permanently.

---

## 4. Standard Project Directory Blueprint (Future Greenlight)

Do **not** pre-populate project folders until a project is approved and registered in `OPERATIONS/PROJECT_TRACKER.json`. Once greenlit, each project uses:

```text
PROJECTS/PRJ-YYYY-NNN_<slug>/
├── PROJECT_BRIEF.md
├── 01_STRATEGY/
├── 02_SCRIPTS/
├── 03_VISUAL_SCRIPTS/
├── 04_ANIMATION/
├── 05_AUDIO_VIDEO/
└── 06_QA/
```

---

## 5. Production Pipeline, Handoffs & Quality Gates

All production work is tracked in `OPERATIONS/PROJECT_TRACKER.json` (`PRJ-YYYY-NNN`) and `OPERATIONS/TASK_TRACKER.json` (`TSK-YYYY-NNN`). Specialists report outputs exclusively to Brian; they must never bypass Brian to self-publish or contact the Executive Producer directly.

### 5.1 End-to-End Dependency-Aware Pipeline (10 Stages)

The studio uses a dependency-aware 10-stage pipeline (not a rigid requirement that independent branches run serially):

1. **Content Research & Topic Selection (`content-strategist`)** -> Topic candidates evaluated against `STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md` Section D (8 criteria + scoring framework).
2. **Topic Evaluation & Approval (`brian` + Executive Producer gate)** -> Concept brief & project greenlight registered in `PROJECT_TRACKER.json`.
3. **Expressive Dialogue Scriptwriting (`scriptwriter`)** -> Narrative/dialogue script with explicit version tags (`_v01_draft.md`, etc.) following the **Quality-First Duration Policy** (`60–120s` flexible guide; `180s` technical YouTube Shorts ceiling; recommend long-form if `>180s` is required for completeness), general-audience spoken clarity, bounded analogies, strictly separated TTS performance metadata, and `scriptwriter`'s mandatory 7-point pre-submission Quality Gate. The approved script is the canonical source of truth for all spoken words.
4. **Visual Direction & Shot Breakdown (`visual-scriptwriter`)** -> Scene-by-scene visual direction, style recommendation (`CHANNEL_STRATEGY.md` Section F), and approved dialogue timing specification. Must **never** modify dialogue silently.
5. **Parallel Production Branches (only when Stage 3 & Stage 4 prerequisites are stable):**
   - **Visual Branch (`animation-producer`):** Asset preparation, character/prop/background production, and motion/code-driven animation scenes.
   - **Audio Branch (`audio-video-editor`):** Voice generation, dialogue editing, music, and sound effects.
   - *Synchronization Rule:* Both branches must reference the exact same approved script version and compatible timing specs. If dialogue or timing changes after either branch starts, Brian must assess impact, increment versions monotonically, and trigger rework on affected deliverables before assembly.
6. **Composition, Assembly & Rendering (`animation-producer` / `audio-video-editor`)** -> Combine visual and audio deliverables, timing, captions, and export package. *(If Remotion is used, treat it as a composition, code-driven animation, timing, and rendering layer—not an automatic generator for all character motion.)*
7. **Quality Assurance (`qa-specialist`, on-demand)** -> Standards verification (`Pass` / `Fail` with concrete defect list) against Sections 1–5 and `CHANNEL_STRATEGY.md` before final review.
8. **Final Review (`brian` -> Executive Producer gate)** -> Brian verifies deliverable completeness before presenting candidate master (`_approved` / `_final`) to Executive Producer.
9. **Publishing (`brian`, only with explicit Executive Producer authorization)** -> Public release only after Executive Producer approval (`STUDIO_CHARTER.md` Section 4).
10. **Performance Analysis & Documented Learning (`brian` + `content-strategist`)** -> Collect platform metrics (`CHANNEL_STRATEGY.md` Section H) and log evidence-backed findings without inventing missing metrics.

### 5.2 Handoff & Review Standards

- **Self-Contained Delegation Briefs:** Every specialist handoff must specify context, scope/workspace boundary, `Model: "inherit"`, exact input paths + versions, expected output path + version, and explicit acceptance criteria.
- **Handoff Verification Record:** For each handoff, Brian must record specialist ID, task ID, input/version references, output/version references, review status (`accepted`, `revision_required`, or `blocked`), and concise evidence.
- **Quality Gates:** Deliverables failing acceptance criteria receive specific defect feedback and return to `rework` with an incremented version; `qa-specialist` never silently overwrites master deliverables. For `scriptwriter`, every draft must also clear the 7-point **Scriptwriter Quality Gate** (general-audience comprehension without prior engineering background, clear first-use term explanations, accurate/bounded analogies where needed, natural spoken flow, engineering accuracy, duration driven by story completeness rather than rigid target numbers, and preserved TTS expression/pacing/pause directions) before handoff to Brian.

---

## 6. Daily Operational Report Standard

Filename: `REPORTS/DAILY/YYYY-MM-DD.md`  
Generated when a daily reporting run is explicitly triggered (by Executive Producer check-in, a verified scheduler, or another approved trigger). Use the studio's confirmed local date/timezone (`STUDIO_CHARTER.md` `A-001`; ask the Executive Producer if undefined). Never claim unattended automated scheduling is active unless configured, tested, and approved.

Required sections:
- **Header Metadata:** Date, Report Author (`Brian`), Active Studio Model, Overall Studio Health.
1. **Executive Summary:** Concise status overview of studio health and key movement.
2. **Project Status:** Changes by `PRJ-YYYY-NNN` (from `OPERATIONS/PROJECT_TRACKER.json`).
3. **Completed Tasks:** `TSK-YYYY-NNN` items completed (from `OPERATIONS/TASK_TRACKER.json`).
4. **Ongoing Tasks:** `TSK-YYYY-NNN` items `in_progress` or `in_review`.
5. **Blocked Tasks:** `TSK-YYYY-NNN` items `blocked` and root cause.
6. **Important Decisions:** Decisions logged (`DEC-YYYY-NNN` from `OPERATIONS/DECISION_LOG.md`).
7. **Budget & Expense Updates:** Spend recorded in `OPERATIONS/EXPENSE_LOG.csv` (explicitly confirm `$0.00` when none).
8. **Quality Issues:** QA findings, rework loops, or deliverable defects.
9. **Risks & Mitigation:** Operational, technical, or schedule risks and mitigations.
10. **Next Actions:** Top prioritized actions for the next cycle.
11. **Items Requiring Executive Producer Approval:** Escalations awaiting explicit Executive Producer sign-off.

*Critical Escalation Rule:* Critical blockers, security anomalies, or major risks must be escalated immediately without waiting for the daily report cycle.

---

## 7. Confirmed Standards vs. Unresolved Technical Specifications

### Confirmed
- Naming patterns, version format, Markdown/JSON/CSV/Git storage formats, single-orchestrator handoffs, **Quality-First Duration Policy** (`60–120s` flexible guide, not a rigid limit; `180s` technical ceiling for YouTube Shorts; long-form consideration if `>180s`; storytelling completeness, audience comprehension, and factual accuracy take priority over duration targets), and daily reporting schema.

### Unresolved / Deferred to Executive Producer Confirmation
- **Animation & Rendering Toolchain:** Not yet selected (e.g., local Remotion, Blender, Manim, or custom canvas/SVG renderer).
- **Audio / Voice Synthesis Toolchain:** Not yet selected; must respect the zero-paid-integration rule unless explicitly approved by Executive Producer.
- **Video Delivery Specs:** Aspect ratio (16:9 vs. 9:16), resolution (1080p vs. 4K), frame rate (24/30/60 fps), episode-specific target runtime (governed by the Quality-First Duration Policy), and loudness target (LUFS) are intentionally left open until the first project format is defined.
