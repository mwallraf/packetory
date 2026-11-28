export const snippets = {
  field: { label: "Add a field", hint: "Name a captured value.", code: "Value FIELD (\\S+)", placeholder: "FIELD" },
  match: { label: "Add a match rule", hint: "Match a line in this state.", code: "  ^PATTERN", placeholder: "PATTERN" },
  record: { label: "Add a record rule", hint: "Record saves the captured values as a row.", code: "  ^PATTERN -> Record", placeholder: "PATTERN" },
};

export type Snippet = keyof typeof snippets;

export function insertSnippet(source: string, position: number, kind: Snippet) {
  const lines = source.split("\n");
  const states = lines.flatMap((line, index) => /^\w{1,48}\r?$/.test(line) ? [index] : []);
  const cursorLine = source.slice(0, position).split("\n").length - 1;
  const snippet = snippets[kind];
  let index: number;
  let prefix = "";

  if (kind === "field") {
    const boundary = states[0] ?? lines.length;
    index = lines.slice(0, boundary).findLastIndex((line) => /^Value\s/.test(line)) + 1;
    if (index === 0 && lines.slice(0, boundary).some((line) => line.trim() && !line.trimStart().startsWith("#"))) return;
    if (index === boundary && states.length > 0) lines.splice(index, 0, "");
  } else {
    const start = states.find((line) => lines[line].trim() === "Start");
    if (start === undefined) {
      if (lines.some((line) => line.trim() && !/^(Value\s|\s*#)/.test(line))) return;
      index = lines.findLastIndex((line) => !!line.trim()) + 1;
      prefix = index ? "\nStart\n" : "Start\n";
    } else {
      const state = states.findLast((line) => line <= cursorLine) ?? start;
      if (["End", "EOF"].includes(lines[state].trim())) return;
      const nextState = states.find((line) => line > state) ?? lines.length;
      index = Math.min(Math.max(state + 1, cursorLine + 1), nextState);
      // Insert before any trailing blank separator, and retain it.
      while (index > state + 1 && !lines[index - 1].trim()) index--;
      if (index === nextState && nextState < lines.length) lines.splice(index, 0, "");
    }
  }

  const newline = source.includes("\r\n") ? "\r\n" : "\n";
  const clean = lines.map((line) => line.replace(/\r$/, ""));
  const before = clean.slice(0, index);
  const start = before.length ? before.join(newline).length + newline.length : 0;
  const insertion = prefix.replaceAll("\n", newline) + snippet.code;
  clean.splice(index, 0, insertion);
  const selectionStart = start + insertion.indexOf(snippet.placeholder);
  return { text: clean.join(newline), selectionStart, selectionEnd: selectionStart + snippet.placeholder.length };
}
