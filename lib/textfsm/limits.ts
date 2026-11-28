import type { TextFsmInput } from "./types";

export const STARTUP_TIMEOUT_MS = 30_000;
export const PARSE_TIMEOUT_MS = 2_000;
export const RESULT_LIMIT = 2_000_000;

export function exceedsInputLimit({ template, text }: TextFsmInput) {
  return template.length > 50_000 || text.length > 250_000;
}
