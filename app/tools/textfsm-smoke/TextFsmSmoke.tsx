"use client";
import { useEffect, useState } from "react";
import { createTemplateCatalog, type TemplateEntry } from "@/lib/textfsm/catalog";
import { createTextFsmClient } from "@/lib/textfsm/client";
import type { TextFsmOutcome } from "@/lib/textfsm/types";

export function TextFsmSmoke() {
  const [client] = useState(createTextFsmClient);
  const [catalog] = useState(createTemplateCatalog);
  const [query, setQuery] = useState("");
  const [matches, setMatches] = useState<TemplateEntry[]>([]);
  const [catalogError, setCatalogError] = useState("");
  const [template, setTemplate] = useState("");
  const [text, setText] = useState("");
  const [result, setResult] = useState<TextFsmOutcome>();
  useEffect(() => () => client.dispose(), [client]);
  return (
    <main>
      <label>Search templates<input value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      <button onClick={async () => {
        try {
          setMatches(await catalog.search(query));
          setCatalogError("");
        } catch {
          setCatalogError("Catalog unavailable");
        }
      }}>Search</button>
      <output>{catalogError}</output>
      {matches.map((entry) => (
        <button key={entry.id} onClick={async () => {
          try {
            setTemplate((await catalog.template(entry.id)).text);
            setCatalogError("");
          } catch {
            setCatalogError("Template unavailable");
          }
        }}>{entry.platform} · {entry.command}</button>
      ))}
      <label htmlFor="fsm-template">Template</label>
      <textarea id="fsm-template" value={template} onChange={(event) => setTemplate(event.target.value)} />
      <label htmlFor="fsm-input">Input</label>
      <textarea id="fsm-input" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={async () => {
        setResult(undefined);
        const started = performance.now();
        const outcome = await client.parse({ template, text });
        console.info("TextFSM parse ms", Math.round(performance.now() - started));
        setResult(outcome);
      }}>Parse</button>
      <button onClick={() => client.cancel()}>Cancel</button>
      <pre data-testid="result">{result && JSON.stringify(result)}</pre>
    </main>
  );
}
