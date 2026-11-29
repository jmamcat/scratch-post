# Changelog

## 1.11.0 (2026-11-29)

- The session gist is updated before a session hands off, not at the end of every turn
  (`modules/handoff`).
- The core loop, run protocol and run-report template no longer ask for usage-ledger rows;
  `modules/usage` stays available for a project that opts in. Quire turns it off.
- After gaps and hygiene, an agent proposes the next feature from the deferred list instead
  of handing the choice to the owner (`modules/handoff`).
- From a 2026-11-29 audit: the ceremony cost about 40 percent of the build's commits and
  protected nothing the specs and scenarios do not.

## 1.10.1 (2026-10-18)

- `bin/check-structure.py` matches module paths in `ARCHITECTURE.md` with `/` separators, so
  S10 no longer reports every module as unlisted on Windows.

## 1.10.0 (2026-10-17)

- Amendment 0010:
  - new `modules/handoff` (session gist, next steps split into human and agent work, working
    documents and an environment record);
  - every CI job green once, with on-demand runs on the branch for workflow changes
    (`modules/hardening`);
  - UX baselines name their fonts (`modules/ux`);
  - scenario runners rebuild stale builds (`modules/scenarios`).

## 1.9.1 (2026-10-17)

- `bin/archive-change.py` stages the change folder before `git mv`, so a change that was
  never committed archives in one run. Before, the move failed after the living specs
  were already written.

## 1.9.0 (2026-10-17)

- Amendment 0009: the readiness review in `modules/hardening` gains a Continuity area (gates
  on CI: fast gates on every pull request, slow ones on a schedule).

## 1.8.1 (2026-10-16)

- `bin/spec-scenarios.py` treats a removed requirement's tombstone as removed, so archiving a
  REMOVED delta no longer reports it as a requirement without scenarios.

## 1.8.0 (2026-10-16)

- Amendment 0008: `modules/hardening` (the production-readiness review), `modules/ux` (a
  0-100 readability and UX scorer with hard checks, floors and a baseline ratchet),
  `adapters/environments.md` (uv, Docker, Compose, sandboxed environments); gates that need
  special machinery (`deploy`, `ux`) get their own names; `structure_allow` may name an app
  shell beside `shared`.

## 1.7.0 (2026-10-16)

- Amendment 0007: `bin/archive-change.py` applies a change's spec deltas to the living specs
  and archives the change; fold back checks the generated scenarios did not change.

## 1.6.0 (2026-10-16)

- Amendment 0006: `P00` declares new packages in their consumers' manifests; workers stop
  only their own processes, by process id.

## 1.5.0 (2026-10-16)

- Amendment 0005: optional `modules/usage`, a ledger of tokens, credits and time per slice
  mapped to harness and model (`bin/usage.py`), with a Usage section in run reports.

## 1.4.0 (2026-10-16)

- Amendment 0004: Acceptance names gates through `bin/gate.sh`; mid-run policy changes
  re-issue open packets (`revision:`).

## 1.3.0 (2026-10-16)

- Amendment 0003: `borrows:` for narrow edits outside owned paths; `run-lanes.sh` never
  batches packets whose paths overlap.

## 1.2.0 (2026-10-16)

- Amendment 0002: run reports open with an Execution table; a coordinator taking a worker
  packet logs a decision record.

## 1.1.0 (2026-10-16)

- Amendment 0001: state indicators need a `@ui` scenario (counterexample from Quire 0001).

## 1.0.0 (2026-10-16)

- Playbook split out of the first project into a project-agnostic folder with a
  `playbook.yaml` binding.
- Core loop (frame, ground, shape, run, verify, fold back), packets and lanes, decisions and
  run reports, verification gates.
- Nine plays: new-system, overhaul, migrate-component, combine-systems, fix-bug,
  add-feature, remove-feature, shift-topology, port-language.
- Modules: specs, scenarios (scenario-first verification, no unit-test gate), structure
  (capability slices, enforced dependency rules), references, demo.
- Evidence-based amendments.

## 0.1.0 (2026-10-16)

- First version inside the Quire workspace as `method/`: references, OpenSpec-style specs,
  packets, run protocol.
