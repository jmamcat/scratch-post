---
id: 0009-note-transclusion
play: add-feature
status: archived
created: 2026-11-30
references: [obsidian]
capabilities: [render]
---

# Note transclusion

## Why

`![[note]]` renders a box that only links to the note (R-RND-03, "full transclusion is
deferred"). In Obsidian, the baseline, the same line shows the note itself, so a vault
written there reads differently here: an index of embedded notes is a page of links. Of the
deferred features in `sessions/NEXT.md` this is the one with the most value for its cost:
it touches one capability, needs no new storage, sync or server route, and fills an existing
syntax rather than adding one.

## Headline scenarios

- An embedded note shows its body inside the embed (R-RND-03).
- `![[note#Heading]]` shows only that heading's section.
- Two notes that embed each other each appear once.

## What changes

- **render**: R-RND-03 modified. A note embed alone in its paragraph shows the note's body
  under a link to it; a heading subpath shows that section. An embed never shows a note
  that is already shown around it, and nesting stops at three levels; there the embed
  falls back to the link. Task checkboxes inside an embed are read-only, since a toggle
  writes to the open note.
- `@quire/render` gains an `embedText` option (path to note text, or null). Packages still
  do no I/O: the web reading view supplies the workspace's copy.

## Out of scope

- Block embeds (`![[note#^id]]`): they still link. A block reference needs the block's
  extent, which the renderer does not track.
- Inline embeds inside a sentence: block content cannot sit in a paragraph, so they link.
- Live refresh of an embed while the host note stays open: the embed is rendered when the
  reading view renders the host.
