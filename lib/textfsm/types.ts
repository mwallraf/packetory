export type TextFsmInput = { template: string; text: string };
export type TextFsmCell = string | (string | Record<string, string>)[];
export type TextFsmOutcome =
  | { status: "ok"; headers: string[]; rows: TextFsmCell[][] }
  | { status: "cancelled" }
  | { status: "error"; code: "input-limit" | "result-limit" | "template" | "parse" | "runtime" | "timeout"; message?: string; line?: number };

export type TextFsmReply = { status: "ready" } | TextFsmOutcome;
