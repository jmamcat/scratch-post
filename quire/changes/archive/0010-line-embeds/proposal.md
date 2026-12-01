---
id: 0010-line-embeds
play: add-feature
status: archived
created: 2026-12-01
references: [obsidian]
capabilities: [render]
---

# Embeds on their own line, and headings that stay the note's own

## Why

Change 0009 shows a note inside its embed only when the embed is alone in its paragraph. A
list of embeds on consecutive lines, or an embed on the line after a sentence, is how notes
written in Obsidian (the baseline) are laid out, and there each line is shown. Here they
stayed links. An independent grader found both, and one defect that came with 0009: an
embedded note's headings took the same ids as the host's, so `#/Host.md#Shared` and the
outline jumped to the embedded heading instead of the host's own.

## Headline scenarios

- Embeds on consecutive lines each show their note (R-RND-03).
- An embed on the line after a sentence shows its note; the sentence stays a paragraph.
- A jump to a heading reaches the note's own heading when an embed holds one of the same name.

## What changes

- **render**: R-RND-03 modified. "Alone in its paragraph" becomes "alone on its line": the
  paragraph is split around the embed. Headings and block anchors inside an embed get ids
  of their own (`embed-<n>-...`, numbered in document order), so they never take the host's.
- The scenarios of 0009 stay as they are; three are added.

## Out of scope

Unchanged from 0009: inline embeds in a sentence, block embeds (`#^id`), live refresh.
