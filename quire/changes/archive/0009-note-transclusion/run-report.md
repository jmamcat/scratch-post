---
change: 0009-note-transclusion
run: 2026-11-30-01
agents: [claude-code/tier-A (single agent; no worker packets)]
result: complete
---

# Run report: Note transclusion

## Execution

| Packet | Run by | Mode | Coordinator ran it |
| --- | --- | --- | --- |
| P01 requirement, scenarios, renderer, reading view | single agent, tier A | sequential | yes: one capability |

## Summary

- **Renderer.** `@quire/render` takes `embedText` (path to note text, or null) and `path` (the
  note being rendered). A note embed alone in its paragraph renders the note's body in
  `.embed-content` under its link (`.embed-title`); `#Heading` renders that heading's section
  (`headingSection`, new in `extract.ts`). Loops back to the open note or to any note already
  shown around the embed, and a fourth level of nesting, fall back to the link.
- **Tasks.** Embedded tasks carry no `data-line`, and the reading view only enables
  checkboxes that do, so a click inside an embed cannot rewrite a line of the open note.
- **Reading view.** `NoteView` passes the workspace's copy (`ws.read`) and the open path.
  `findHeading` replaces the reading view's own heading match, so both use one rule.
- **Scenarios.** Four new R-RND-03 scenarios; two new steps in `STEPS.md` (`... the text "t"
  once`, `... a read-only task "t"`). All four failed before the change and pass after.
- **Windows teardown** (own commit `c1884c0`): the scenario harness now ends the server's
  process tree with `taskkill /T /F`. Before, 16 of 18 render scenarios failed in teardown
  with EPERM on a busy machine; after, 1 of 18.
- **Archive script** (own commit `85d3268`): `archive-change.py` writes LF and UTF-8, so
  archiving no longer rewrites a whole living spec with CRLF on Windows.

## I have some questions, but I proceeded with these recommendations

| # | Question | What I did | Why | Confidence | To reverse |
| --- | --- | --- | --- | --- | --- |
| D-0009-1 | Which deferred feature next? | Note transclusion | One capability, no storage or sync change, fills existing syntax; the others (database views, Canvas, E2E, multi-vault) each need new storage or protocol | high | pick another; this change stands alone |
| D-0009-2 | Transclude inline embeds? | No, they link | Block content cannot sit inside a paragraph | med | render a `<span>` excerpt instead |
| D-0009-3 | Block embeds (`#^id`)? | Link only | The renderer does not track a block's extent | med | add block extents to `extract.ts` |
| D-0009-4 | Refresh an embed when the embedded note changes while the host stays open? | No | The reading view renders on the host's text and the path list; live refresh needs a text subscription | med | key the Reader memo on a workspace text version |

## Blocked or skipped

Nothing blocked. Out of scope as listed in the proposal.

## Verification

| Gate | Result |
| --- | --- |
| check | green: no dependency violations (267 modules), structure 0 violations, 1 warning (S8 `workspace.ts`, existing) |
| render scenarios (`@cap-render`, one worker) | before the renderer change: the 4 new scenarios failed on their assertions, the existing one passed; after: 18 of 18 steps pass, 17 green and 1 teardown EPERM |
| full scenarios (one worker, machine shared with other builders) | 132 passed, 14 failed: 13 teardown EPERM that pass on a re-run (`--last-failed`: 13 of 14), and R-OPS-05 at p95 562 ms against its 500 ms budget (the push path is untouched by this change) |
| reading view in a real browser | server run from source with a scratch vault, headless Edge: `Projects/Alpha#Goals` shows only Goals, `Projects/Beta` shows its body, `Loop` shows "Loop body" once with `Embeds` as a link, embedded tasks are disabled and a click leaves `Todo.md` unchanged; no page errors |

## Playbook friction

`archive-change.py` wrote CRLF on Windows (fixed in this run). The list reporter is the one
to use when the output goes to a file: the line reporter's cursor codes hide the errors.

## Spec drift

None.
