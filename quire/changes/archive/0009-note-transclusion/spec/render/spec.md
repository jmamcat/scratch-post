---
capability: render
prefix: RND
---

# Rendering

## MODIFIED Requirements

### Requirement R-RND-03: Embeds

The system SHALL render `![[file.png]]` (and other image extensions) as an image. A note embed `![[note]]` alone in its paragraph SHALL show the note's body inside the embed block, under a link to the note, and `![[note#Heading]]` SHALL show only that heading's section. An embed SHALL NOT show a note that is already shown around it, and nesting SHALL stop at three levels; there, and for inline note embeds, block embeds (`#^id`) and notes that do not exist, the embed block SHALL only link to the note. Task checkboxes inside an embed SHALL NOT be toggleable.

Layer: ui

#### Scenario: Image and note embeds

- **GIVEN** a cloud server
- **AND** device `pixel`
- **WHEN** `pixel` has `other.md` reading `# Other\n`
- **AND** `pixel` has `e.md` reading `![[diagram.png]]\n\n![[other]]\n`
- **AND** `pixel` opens `e.md` in reading view
- **THEN** the reading view on `pixel` shows an image `diagram.png`
- **AND** the reading view on `pixel` shows an embed of `other.md`

#### Scenario: An embedded note shows its body

- **GIVEN** a cloud server
- **AND** device `pixel`
- **WHEN** `pixel` has `other.md` reading `# Other\n\nFrom the other note\n`
- **AND** `pixel` has `e.md` reading `Before\n\n![[other]]\n`
- **AND** `pixel` opens `e.md` in reading view
- **THEN** the reading view on `pixel` shows an embed of `other.md`
- **AND** the reading view on `pixel` shows the text `From the other note`

#### Scenario: A heading embed shows only its section

- **GIVEN** a cloud server
- **AND** device `pixel`
- **WHEN** `pixel` has `other.md` reading `# Alpha\n\nalpha text\n\n# Beta\n\nbeta text\n`
- **AND** `pixel` has `e.md` reading `![[other#Beta]]\n`
- **AND** `pixel` opens `e.md` in reading view
- **THEN** the reading view on `pixel` shows the text `beta text`
- **AND** the reading view on `pixel` does not show `alpha text`

#### Scenario: Notes that embed each other appear once

- **GIVEN** a cloud server
- **AND** device `pixel`
- **WHEN** `pixel` has `a.md` reading `A body\n\n![[b]]\n`
- **AND** `pixel` has `b.md` reading `B body\n\n![[a]]\n`
- **AND** `pixel` opens `a.md` in reading view
- **THEN** the reading view on `pixel` shows the text `A body` once
- **AND** the reading view on `pixel` shows the text `B body` once

#### Scenario: A task inside an embed is read-only

- **GIVEN** a cloud server
- **AND** device `pixel`
- **WHEN** `pixel` has `todo.md` reading `- [ ] Water the plants\n`
- **AND** `pixel` has `e.md` reading `![[todo]]\n`
- **AND** `pixel` opens `e.md` in reading view
- **THEN** the reading view on `pixel` shows a read-only task `Water the plants`
