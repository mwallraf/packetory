import { expect, it } from "vitest";
import { insertSnippet } from "./snippets";

it("inserts a field before the first state and selects the field name", () => {
  const source = "Value FIRST (\\w+)\n\nStart\n  ^start -> Next\n\nNext\n  ^next";
  const change = insertSnippet(source, source.length, "field")!;
  expect(change.text).toBe(source.replace("FIRST (\\w+)\n", "FIRST (\\w+)\nValue FIELD (\\S+)\n"));
  expect(change.text.slice(change.selectionStart, change.selectionEnd)).toBe("FIELD");
});

it("inserts a record rule into the current state and keeps the separator", () => {
  const source = "Value FIRST (\\w+)\n\nStart\n  ^start -> Next\n\nNext\n  ^next";
  const change = insertSnippet(source, source.indexOf(" -> Next"), "record")!;
  expect(change.text).toContain("  ^start -> Next\n  ^PATTERN -> Record\n\nNext");
  expect(change.text.slice(change.selectionStart, change.selectionEnd)).toBe("PATTERN");
});

it("can add Start to a values-only draft and preserves unsupported drafts", () => {
  expect(insertSnippet("Value FIRST (\\w+)", 0, "match")?.text).toBe("Value FIRST (\\w+)\n\nStart\n  ^PATTERN");
  expect(insertSnippet("Value incomplete\n\nStart\n\nEOF", 99, "record")).toBeUndefined();
  expect(insertSnippet("broken header", 0, "match")).toBeUndefined();
});
