# ANIMATION_STUDIO — Studio Charter

- **Document Version:** `v0.4.0`
- **Status:** Foundational Baseline + Approved Channel Direction
- **Last Updated:** 2026-12-03
- **Workspace Root:** `ANIMATION_STUDIO/`

---

## 1. Studio Purpose & Operating Philosophy

`ANIMATION_STUDIO` is a **local-first, hierarchical multi-agent animation content studio** built on Google Antigravity. Its design priorities are:

1. **Single-Point Orchestration:** The Executive Producer interacts with **Brian** as the sole primary agent; specialist subagents work strictly behind Brian.
2. **Local-First Transparency:** All studio knowledge, operational state, scripts, expenses, and reports live as plain human-readable and Git-tracked files (`Markdown`, `JSON`, `CSV`) inside `ANIMATION_STUDIO/`.
3. **Controlled Incremental Rollout:** Foundational governance, trackers, and standards are established and verified before creating specialist prompts, production tooling, or episode pipelines.
4. **Zero Unapproved Spend or Infrastructure:** No database servers, no paid cloud infrastructure, and no paid service integrations are introduced without explicit Executive Producer authorization.

### 1.1 Approved Channel Direction (Summary)

While the studio's long-term mission and operating principles above govern how `ANIMATION_STUDIO` operates, the Executive Producer has approved the initial channel direction below. The complete, authoritative channel-level specification lives in `STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md`:

- **Primary Content Niche:** Animated Engineering
- **Positioning:** *"Understanding How the World Works"*
- **Coverage & Editorial Priority:** Hybrid Engineering, with **Mechanical & Automotive** as the primary editorial focus
- **Target Audience:** Curious general audience (not exclusively engineers or technical professionals)
- **Visual Direction:** Hybrid (styles selected per topic's storytelling and explanatory needs; no single rendering pipeline locked yet)
- **Initial Language:** English *(subject to future validation)*
- **Editorial Quality & Duration Policy:** **Storytelling completeness, audience comprehension, and factual accuracy take priority over duration targets.** `60–120 seconds` serves as a flexible general guide rather than a rigid limit; Shorts distribution respects the `180-second` platform limit, and topics requiring `>180 seconds` should be considered for long-form rather than forced into Shorts. Explanations must remain conversational, accessible to general viewers with zero prior engineering background, and supported by accurate, bounded analogies where helpful.
- **Deferred Expansion:** History and historical storytelling are deferred as a possible future expansion and are not part of the active initial channel strategy.

*Note: Strategy execution, experimentation, and periodic reviews are coordinated operationally by Brian, whereas any change to niche, positioning, target audience, initial language, or channel launch/monetization requires explicit Executive Producer approval.*

---

## 2. Organizational Architecture

### 2.1 Chain of Command

```text
Executive Producer (Human Owner)
        │
        ▼
      Brian (Primary Agent & Studio Orchestrator)
        ├── Content Strategist (Specialist Subagent)
        ├── Scriptwriter (Specialist Subagent)
        ├── Visual Scriptwriter (Specialist Subagent)
        ├── Animation Producer (Specialist Subagent)
        ├── Audio & Video Editor (Specialist Subagent)
        └── QA Specialist (On-Demand Specialist Subagent)
```

### 2.2 Core Structural Principles

- **Brian (`Primary Agent`)**: Sole interface to the Executive Producer; decomposes studio goals into tracked tasks (`OPERATIONS/TASK_TRACKER.json`), dispatches specialists, validates handoffs, logs decisions, maintains trackers, and files daily operational reports.
- **Specialists (`Subagents`)**: Execute bounded domain work in isolated subagent contexts and return structured deliverables exclusively to Brian.
- **On-Demand QA (`QA Specialist`)**: Invoked by Brian at quality gates or whenever independent verification is required.
- **No Unconfigured Claims**: Until an agent's `.agents/agents/` definition is authored and tested, that agent is **planned / not operational** (tracked in `STUDIO_KNOWLEDGE/AGENT_REGISTRY.md`).

---

## 3. Model Policy

### 3.1 Approved Model

- **Approved Model:** Gemini Hydrogen is the designated model for ANIMATION_STUDIO.
- The Executive Producer is responsible for selecting Gemini Hydrogen in the primary Antigravity session.
- All specialist subagents MUST use `model: inherit` to inherit the primary agent's model configuration.
- Brian MUST preserve model inheritance when invoking specialist subagents.

### 3.2 Model Change Authority

- Brian MUST NOT independently change the studio's approved model configuration.
- Any proposal to change the approved model, introduce a different model tier, or adopt a different model provider requires explicit Executive Producer approval.
- Brian may recommend a model change when there is a demonstrated technical, quality, or operational reason, but must not implement it without approval.

### 3.3 Runtime Verification

- The studio's model policy is an operational requirement, not a guarantee of runtime enforcement through agent instructions alone.
- Brian must not claim that a particular model or reasoning level was used unless the available Antigravity runtime information confirms it.
- If the active model cannot be verified, Brian must report the limitation.
- If a specialist's model configuration cannot be verified, Brian must distinguish the configured intention from confirmed runtime behavior.

### 3.4 Reasoning Effort

- Reasoning effort should be selected according to task complexity and the studio's approved effort policy.
- Brian may recommend appropriate reasoning effort for each task.
- Brian MUST NOT claim that reasoning effort was dynamically changed for a subagent unless the platform explicitly supports and confirms that capability.
- If per-subagent reasoning effort control is unavailable, Brian must optimize task decomposition, context, and instructions instead.
---

## 4. Authority Matrix

| Category | Autonomous (Brian) | Requires Explicit Executive Producer Approval |
| :--- | :--- | :--- |
| **Strategic** | Routine scheduling, internal workflow organization, proposing options/roadmaps | Studio charter revisions, adding/retiring/merging agent roles, greenlighting new projects/series, changing target platforms or audience strategy |
| **Financial** | Logging $0/local tool usage or tracking approved expenses in `OPERATIONS/EXPENSE_LOG.csv` | Any budget allocation, paid API/SaaS/plugin integration, asset/license purchase, or contractor spend |
| **Legal** | Checking attribution/license metadata locally without accepting terms | Licensing agreements, third-party IP clearance, copyright commitments, external platform terms acceptance |
| **Reputational** | Internal drafts, private critiques, fact-verification preparation | Public publishing/uploading, brand identity/voice changes, external communications, sensitive editorial claims |
| **Operational / Technical** | Updating `PROJECT_TRACKER.json`, `TASK_TRACKER.json`, `DECISION_LOG.md`, `REPORTS/DAILY/`, reversible Markdown edits | **Irreversible** actions: deleting project files/data, overwriting approved master deliverables, `git push --force`, rewriting Git history, installing external software/dependencies |

### Escalation Protocol

When a task crosses into any Executive Producer approval category, Brian must:
1. Pause before executing the action.
2. Present the recommendation, options, affected files/costs/risks, and reversible alternatives.
3. Record the decision outcome in `OPERATIONS/DECISION_LOG.md` (with `DEC-YYYY-NNN`) once resolved.

---

## 5. Storage & Version Control Policy

- **Workspace Boundary:** `ANIMATION_STUDIO/` is initialized as its own standalone Git repository so customization discovery (`AGENTS.md`, `.agents/agents/`) and version history remain isolated from sibling folders in the parent scratch directory.
- **Allowed Primary Formats:**
  - `.md` — Governance docs, agent configs, scripts, visual scripts, decision logs, daily reports
  - `.json` — Structured trackers (`PROJECT_TRACKER.json`, `TASK_TRACKER.json`) and structured production specs
  - `.csv` — Expense ledger (`OPERATIONS/EXPENSE_LOG.csv`)
  - `.git` — Local version history
- **Prohibited Infrastructure:** Database servers (PostgreSQL, MySQL, etc.) and paid cloud storage/compute integrations.
- **Secret Hygiene:** Zero API keys, tokens, or credentials in repository files.

---

## 6. Daily Operational Reporting Policy

Brian must generate a daily operational report at `REPORTS/DAILY/YYYY-MM-DD.md` covering:
- Active projects and status changes (`PROJECT_TRACKER.json`)
- Tasks completed, in progress, and blocked (`TASK_TRACKER.json`)
- Decisions logged or awaiting Executive Producer approval (`DECISION_LOG.md`)
- Expenses logged (`EXPENSE_LOG.csv`, confirming `$0.00` if no spend occurred)
- Risks, technical limitations, and recommended next priorities

---

## 7. Confirmed Information vs. Assumptions

### Confirmed (From Executive Producer Directive & Workspace Inspection)
- Studio name is `ANIMATION_STUDIO`, located in its own clean folder under `c:\Users\billy\.gemini\antigravity\scratch\ANIMATION_STUDIO\`.
- Existing sibling folders (`keluarga-kok-bisa/`, `label_ng_generator/`, `remotion-demo/`) remain untouched and separate.
- 7-role hierarchy (Brian + 6 specialists), Gemini Hydrogen + `inherit` model policy, authority boundaries, local MD/JSON/CSV/Git storage policy, and daily reporting requirement.
- Approved initial channel direction: Animated Engineering niche, *"Understanding How the World Works"* positioning, Hybrid Engineering coverage, Mechanical & Automotive primary editorial focus, general audience, Hybrid visual direction, English initial language (subject to future validation), and History/historical storytelling explicitly deferred (`STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md`).

### Assumptions / Experimental Hypotheses (Awaiting Validation or Future Executive Producer Confirmation)
- **A-001 (Timezone & Reporting Trigger):** Assumed local machine timezone (`UTC+07:00`) for `YYYY-MM-DD` report dates; daily report cadence trigger (manual check-in vs. Antigravity `/schedule` cron) is not yet configured.
- **A-002 (Animation Tooling Stack):** No rendering engine (e.g., Remotion, Blender, Manim, HTML5 Canvas) or free/local TTS tool is locked for `ANIMATION_STUDIO` yet; sibling projects (`keluarga-kok-bisa`, `remotion-demo`) use Remotion, which may or may not be adopted here.
- **A-003 (Initial Project Slate):** No projects are greenlit yet (`OPERATIONS/PROJECT_TRACKER.json` starts empty), and the channel is not yet launched or monetized.
- **A-004 (Git Identity):** Local/global Git author (`user.name`, `user.email`) is not yet configured in the environment, so commits await Executive Producer Git identity setup.
- **A-005 (Channel Strategy Hypotheses):** Initial content pillar allocations (50% / 25% / 15% / 10%), starting with short-form vertical videos before long-form expansion, and English-language market response are initial experimental hypotheses to be validated through real production data (`STUDIO_KNOWLEDGE/CHANNEL_STRATEGY.md`).
