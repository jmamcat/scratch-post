# Session gist

The running handoff for whoever picks this repository up next, person or agent. Update it
before a session hands off: what is true now, what is open, what to do first. Keep it short; history lives in git, change folders and run reports.

## Now (2026-11-30, local)

- **Local `main`** holds Quire 0.1.0, every agent item in `sessions/NEXT.md`, the Windows
  fix (`3a8514c`) and change 0008 (merge `855bfec`). It is ahead of `origin/main` and not
  pushed: pushing to the public repository is the owner's call.
  - Checked on Windows 10, Node 24.18, one Playwright worker: check green, scenarios 142/142.
- **Change 0008** (templates and the slash menu):
  - Templates: insert at the cursor and new note from a template, with `{{title}}`,
    `{{date}}`, `{{time}}` and formats; properties merge.
  - Slash menu: `/` at the start of a line or after a space; block inserts and commands.
- **Change 0009** (note transclusion, 2026-11-30): `![[note]]` alone on its line shows the
  note, `![[note#Heading]]` its section; loops and a fourth level fall back to the link.
  Change 0010 (2026-12-01) makes that line-level (`![[a]]` and `![[b]]` on consecutive lines
  each show) and gives headings inside an embed ids of their own. Not pushed, like the rest of
  local `main`.
- **Specs.** 12 capabilities, 94 requirements, 151 scenarios.

- **The Windows fix** (2026-10-18): the gates run on Windows. Behaviour on Linux is
  unchanged. On a busy machine some teardowns still fail with EPERM while Windows holds a
  data folder being deleted (9 of 136 on 2026-11-29 before the merge, 0 on the run after);
  the scenario steps themselves passed. Rerun, or use `--workers=1`.
  - Server and CLI entry guards compare `pathToFileURL(argv[1])`, not `file://` plus a path.
  - Scenarios and the demo run tsx and vite through `process.execPath` and the package's JS
    entry, since `node_modules/.bin` holds `.cmd` shims there that `spawn()` cannot run.
  - Teardown stops servers before cleanups delete their folders, with retries for the
    lock Windows keeps a moment after exit.
  - The render gallery and the S10 structure rule use `/` paths.

## Open

1. **Tag `v0.1.0`.** The agent's git proxy refuses tag pushes as a policy denial (HTTP
   403), so the owner tags it. Use the release commit:

   ```sh
   git fetch origin && git tag -a v0.1.0 5adae66 -m "Quire 0.1.0" && git push origin v0.1.0
   ```

   Or create the release in the GitHub UI (Releases, Draft a new release, tag `v0.1.0`,
   target `5adae66`).
2. **Make the repository private.** The owner will do this. `cloud-files/` includes a
   LinkedIn draft.
3. **Next features** (`sessions/NEXT.md`, item 3). Templates and the slash menu are done; an
   agent may propose the next one from that list.
4. **Push local `main`.** It carries 0008 and the Windows fix; the owner pushes or asks for a PR.

## Budget

The free cloud credit ($250) is nearly spent. Prefer:

- small, single-agent changes over fan-out waves;
- one gate run per change, not repeated full runs;
- `check` plus the affected scenarios while iterating, and the full `scenarios` gate once
  before pushing;
- `deploy` and `ux` only when the change touches them (CI runs both weekly).

## Resume

```sh
pnpm -C quire install
pnpm -C quire check
pnpm -C quire scenarios
playbook/bin/gate.sh deploy   # needs Docker
playbook/bin/gate.sh ux       # about 10 minutes
```

Read `AGENTS.md`, `sessions/LEARNINGS.md`, then `playbook/README.md`. The next change number is 0011.

## Environment quirks (cloud agent containers)

- **Docker daemon.** It is not started after a container restart. Run `dockerd` in the
  background first.
- **Docker Hub.** It is rate limited. Use
  `QUIRE_NODE_IMAGE=mirror.gcr.io/library/node:24-bookworm-slim`.
- **TLS inspection.** The proxy inspects TLS, so `docker build` needs the `extra_ca` build
  secret (`deploy/README.md`).
- **Tag pushes.** They are refused (403). Branch pushes work.

## Environment quirks (local Windows)

- **Corepack.** `corepack enable` needs write access to the Node folder. Without admin, use
  `corepack enable --install-directory <a user folder>` and put that folder on `PATH`; the
  scripts call `pnpm` by name.
- **Browser.** `pnpm -C quire --filter @quire/scenarios exec playwright install chromium`.

## Log

| Date | What |
| --- | --- |
| 2026-10-16 | Playbook, references, Quire MVP; changes 0001 to 0003 (workspace UX, production hardening) |
| 2026-10-17 | Change 0004 (release 0.1.0), PR #2 merged; PR #3 merged (action bumps, run report, this gist, `cloud-files/`); tag push refused, left to the owner |
| 2026-10-17 | `sessions/NEXT.md`; CI deploy and ux fixed; changes 0005 to 0007; Dependabot; Node 24; PR #4 merged |
| 2026-10-17 | Change 0008 (templates and the slash menu) on the branch |
| 2026-10-17 | `sessions/LEARNINGS.md`; session closed with everything pushed |
| 2026-10-18 | `sessions/LOCAL-HANDOFF.md`: copiable prompt to move the project into the local workspace |
| 2026-10-18 | Cloned into a local Windows workspace; `fix/windows-portability` makes check and scenarios pass there |
| 2026-11-30 | Change 0009 (note transclusion); scenario teardown ends the server tree on Windows; archive script keeps LF |
| 2026-12-01 | Change 0010 (line-level embeds, heading ids inside embeds), from an independent grader's findings |
