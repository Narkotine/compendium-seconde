/** Rendu d’un texte enrichi : $TeX$, **gras**, retours à la ligne. */
import katex from 'katex';
import { esc } from '../../ui';

export function tex(src: string, display = false): string {
  try {
    return katex.renderToString(src, { throwOnError: false, displayMode: display, output: 'html', strict: 'ignore', trust: false, minRuleThickness: 0.06 });
  } catch {
    return `<span class="katex-error">${esc(src)}</span>`;
  }
}

export function rich(s: string): string {
  const parts: string[] = [];
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+)\$/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    parts.push(inline(s.slice(last, m.index)).replace(/\n/g, '<br>'));
    parts.push(m[1] != null ? tex(m[1], true) : tex(m[2], false));
    last = m.index + m[0].length;
  }
  parts.push(inline(s.slice(last)).replace(/\n/g, '<br>'));
  return parts.join('');
}

function inline(s: string): string {
  return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]+)`/g, '<code>$1</code>');
}
