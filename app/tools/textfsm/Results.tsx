"use client";

import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/lib/hooks/useCopyToClipboard";
import type { TextFsmOutcome } from "@/lib/textfsm/types";

const errors = {
  "input-limit": "The input is too large. Try a shorter command output or template.",
  "result-limit": "The results are too large. Parse a smaller section of the output.",
  template: "Check the template syntax",
  parse: "The template stopped while processing the output. Check the matching rules.",
  runtime: "The parser could not run. Try Parse again.",
  timeout: "Parsing timed out. Try a smaller input or simplify the matching rules.",
};

export function Feedback({ outcome, working }: { outcome?: TextFsmOutcome; working: boolean }) {
  let message = "";
  if (working) message = "Working…";
  else if (outcome?.status === "cancelled") message = "Parse cancelled.";
  else if (outcome?.status === "error") {
    const line = outcome.line ? ` at line ${outcome.line}` : "";
    message = outcome.code === "template" ? `${errors.template}${line}.` : errors[outcome.code];
    if (outcome.message) message += ` ${outcome.message}`;
  } else if (outcome?.status === "ok") {
    const count = outcome.rows.length;
    message = count ? `${count} ${count === 1 ? "row" : "rows"}` : "No rows matched. Check that the template matches the device command and that the output includes its expected header.";
  }

  return <p role="status" className="min-w-0 break-words text-sm text-muted-foreground">{message}</p>;
}

export function Results({ result }: { result: Extract<TextFsmOutcome, { status: "ok" }> }) {
  const { copy, copied, error } = useCopyToClipboard();
  const { headers, rows } = result;
  // Limit rendered DOM for large but valid outputs. Clipboard still includes every row.
  const preview = rows.slice(0, 200);

  return (
    <section aria-labelledby="textfsm-results" className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="textfsm-results" className="text-lg font-semibold">Results</h2>
        <Button variant="outline" onClick={() => void copy(JSON.stringify(rows.map((row) =>
          Object.fromEntries(headers.map((header, index) => [header, row[index]])),
        ), null, 2))}>{copied ? "Copied!" : "Copy JSON"}</Button>
      </div>
      <p role="status" className="sr-only">{copied ? "JSON copied." : ""}</p>
      {error && <p role="alert" className="text-sm text-destructive">Clipboard unavailable. Try copying again.</p>}
      <div role="region" aria-label="Parsed rows" tabIndex={0} className="max-w-full overflow-x-auto rounded-lg border focus-visible:ring-2 focus-visible:ring-ring">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted">
            <tr>{headers.map((header) => <th key={header} scope="col" className="px-3 py-2 font-medium">{header.replaceAll("_", " ")}</th>)}</tr>
          </thead>
          <tbody className="font-mono">
            {preview.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t">
                {row.map((cell, cellIndex) => <td key={cellIndex} className="px-3 py-2 align-top whitespace-pre-wrap [overflow-wrap:anywhere]">{typeof cell === "string" ? cell : JSON.stringify(cell)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length > preview.length && <p className="text-sm text-muted-foreground">Showing the first {preview.length} rows. Copy JSON includes all {rows.length} rows.</p>}
    </section>
  );
}
