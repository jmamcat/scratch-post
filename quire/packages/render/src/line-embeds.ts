/**
 * Note embeds that stand alone on their line inside a paragraph: the paragraph splits around
 * them so each renders as a block (R-RND-03).
 */
import type { StateCore, Token } from 'markdown-it';
import { IMAGE_EXTENSIONS, knownExtension, type WikiMeta } from './syntax.ts';
function isImage(target: string): boolean {
  const ext = knownExtension(target);
  return ext !== null && IMAGE_EXTENSIONS.has(ext);
}

const isBreak = (c: Token): boolean => c.type === 'softbreak' || c.type === 'hardbreak';

function isNoteEmbed(c: Token | undefined): boolean {
  const m = c?.type === 'wikilink' ? (c.meta as WikiMeta) : null;
  return !!m?.embed && !isImage(m.target);
}

/**
 * A paragraph's inline children cut into runs, with every note embed that stands alone on its
 * line as a run of its own; null when there is no such embed.
 */
export function embedRuns(children: Token[]): Token[][] | null {
  const lines: Token[][] = [[]];
  for (const c of children) {
    if (isBreak(c)) lines.push([]);
    lines[lines.length - 1]!.push(c);
  }
  const embedOf = (line: Token[]): Token | undefined => {
    const visible = line.filter((c) => !isBreak(c) && !(c.type === 'text' && c.content.trim() === ''));
    return visible.length === 1 && isNoteEmbed(visible[0]) ? visible[0] : undefined;
  };
  if (!lines.some(embedOf)) return null;
  const runs: Token[][] = [];
  let text: Token[] = [];
  for (const line of lines) {
    const embed = embedOf(line);
    if (!embed) {
      text.push(...(text.length ? line : line.filter((c) => !isBreak(c))));
      continue;
    }
    if (text.length) runs.push(text);
    runs.push([embed]);
    text = [];
  }
  if (text.length) runs.push(text);
  return runs;
}

/** One paragraph per run; an embed run renders as a block, so its <p> is hidden. */
export function splitParagraph(state: StateCore, open: Token, inline: Token, runs: Token[][]): Token[] {
  const out: Token[] = [];
  const lastText = runs.map((r) => !isNoteEmbed(r[0])).lastIndexOf(true);
  runs.forEach((run, k) => {
    const embed = run.length === 1 && isNoteEmbed(run[0]);
    const p = new state.Token('paragraph_open', 'p', 1);
    const body = new state.Token('inline', '', 0);
    const end = new state.Token('paragraph_close', 'p', -1);
    p.map = open.map;
    p.block = end.block = true;
    body.map = inline.map;
    body.children = run;
    p.hidden = end.hidden = embed || open.hidden;
    // A block id names the paragraph's last line, so it stays with the last run of text.
    if (k === lastText) p.attrs = open.attrs;
    if (embed) (run[0]!.meta as WikiMeta).block_ = true;
    out.push(p, body, end);
  });
  return out;
}
