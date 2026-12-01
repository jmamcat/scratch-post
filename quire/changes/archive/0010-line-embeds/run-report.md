---
change: 0010-line-embeds
run: 2026-12-01-01
agents: [claude-code/tier-A (single agent; no worker packets)]
result: complete
---

# Run report: Embeds on their own line, and headings that stay the note's own

## Execution

| Packet | Run by | Mode | Coordinator ran it |
| --- | --- | --- | --- |
| P01 requirement, scenarios, renderer | single agent, tier A | sequential | yes: one capability |

## Summary

- **Line-level embeds.** A paragraph whose lines include a note embed standing alone is split
  around it (`line-embeds.ts`): text runs stay paragraphs, each embed line renders as a block
  and so shows its note. A block id stays with the last run of text, since it names the
  paragraph's last line. Inline embeds inside a sentence still link.
- **Heading ids.** Rendering an embed numbers it in document order and gives its headings and
  block anchors the prefix `embed-<n>-`, so `#/Host.md#Shared`, heading links and the outline
  reach the host's own heading. Host ids are unchanged, and so is the approved gallery
  (R-RND-00 passes).
- `WikiMeta` moved to `syntax.ts` (re-exported from `parser.ts`) so the new module does not
  form an import cycle; `parser.ts` stays under the 300-line soft limit.
- Three R-RND-03 scenarios and one step added; the scenarios of 0009 are unchanged.

## I have some questions, but I proceeded with these recommendations

| # | Question | What I did | Why | Confidence | To reverse |
| --- | --- | --- | --- | --- | --- |
| D-0010-1 | Does a spec change of this kind need the owner's sign-off? | No: `sessions/NEXT.md` item 3 lets an agent propose and build the next step of a feature; the owner may redirect | Same footing as 0009 | med | revert the change commit |
| D-0010-2 | Ids for headings inside embeds: by path or by position? | By position (`embed-<n>-`) | Unique even when one note is embedded twice; stable for a given note text | med | prefix with the embedded path instead |

## Blocked or skipped

Nothing blocked.

## Verification

| Gate | Result |
| --- | --- |
| check | green: no dependency violations (268 modules), structure 0 violations, 1 existing warning (S8 `workspace.ts`) |
| R-RND-03 before the renderer change | 5 passed, the 3 new failed |
| `@cap-render` and R-NAV-06 after (one worker) | 22 of 22 passed, no teardown EPERM |
| grader's renderer cases (`render_cases.mts`, 34) | 31 of 34 before, 34 of 34 after |
| reading view in a real browser | server from source, scratch vault, headless Edge: two embeds on consecutive lines both shown; `#/Dupids2.md#Shared` with a 200-paragraph embedded note holding `# Shared` lands on the host's heading (the embedded one is 8,559 px above it, id `embed-1-shared`); the outline lists `Shared` once; no page errors |

## Playbook friction

None new. `archive-change.py` now keeps LF (fixed during 0009's run).

## Spec drift

None.
