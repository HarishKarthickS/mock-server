/** Navy + yellow, BSD man-page palette. Not cream paper, not journalctl grey. */
export const ANSI = {
  reset: "\x1b[0m",
  bold: "\x1b[1m",
  dim: "\x1b[2m",
  underline: "\x1b[4m",
  navyFg: "\x1b[38;2;10;28;72m",
  navyBg: "\x1b[48;2;10;28;72m",
  yellow: "\x1b[38;2;244;208;63m",
  ivory: "\x1b[38;2;248;246;240m",
} as const;

export function headerBar(text: string): string {
  const pad = `  ${text}  `;
  return `${ANSI.navyBg}${ANSI.yellow}${ANSI.bold}${pad}${ANSI.reset}`;
}

export function section(name: string): string {
  return `${ANSI.yellow}${ANSI.bold}${name}${ANSI.reset}`;
}

export function option(flag: string): string {
  return `${ANSI.yellow}${flag}${ANSI.reset}`;
}

export function navy(text: string): string {
  return `${ANSI.navyFg}${text}${ANSI.reset}`;
}
