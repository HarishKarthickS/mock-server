/** Quiet CLI palette: dim labels, teal flags. Not a navy/yellow man page. */
export const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  teal: "\x1b[38;2;20;184;166m",
  green: "\x1b[38;2;52;211;153m",
  amber: "\x1b[38;2;251;191;36m",
  red: "\x1b[38;2;248;113;113m",
} as const;

export function heading(name: string): string {
  return `${ANSI.bold}${name}${ANSI.reset}`;
}

export function option(flag: string): string {
  return `${ANSI.teal}${flag}${ANSI.reset}`;
}

export function dim(text: string): string {
  return `${ANSI.dim}${text}${ANSI.reset}`;
}

export function statusColor(status: number, text: string): string {
  if (status >= 500) {
    return `${ANSI.red}${text}${ANSI.reset}`;
  }
  if (status >= 400) {
    return `${ANSI.amber}${text}${ANSI.reset}`;
  }
  return `${ANSI.green}${text}${ANSI.reset}`;
}
