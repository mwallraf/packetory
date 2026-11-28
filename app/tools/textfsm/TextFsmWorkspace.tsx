"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createTextFsmClient } from "@/lib/textfsm/client";
import type { TextFsmOutcome } from "@/lib/textfsm/types";
import { example } from "./example";
import { Feedback, Results } from "./Results";

export function TextFsmWorkspace() {
  const [client] = useState(createTextFsmClient);
  const [text, setText] = useState("");
  const [template, setTemplate] = useState("");
  const [working, setWorking] = useState(false);
  const [outcome, setOutcome] = useState<TextFsmOutcome>();
  const request = useRef(0);
  const busy = useRef(false);
  const ready = !!(text.trim() && template.trim());

  useEffect(() => () => {
    request.current++;
    client.dispose();
  }, [client]);

  function invalidate() {
    request.current++;
    busy.current = false;
    client.cancel();
    setWorking(false);
    setOutcome(undefined);
  }

  async function parse() {
    if (!ready || busy.current) return;
    const active = ++request.current;
    busy.current = true;
    setWorking(true);
    setOutcome(undefined);
    const result = await client.parse({ text, template });
    if (request.current !== active) return;
    busy.current = false;
    setWorking(false);
    setOutcome(result);
  }

  function loadExample() {
    if ((text || template) && !window.confirm("Replace the CLI output and template with the example?")) return;
    invalidate();
    setText(example.text);
    setTemplate(example.template);
  }

  return (
    <section aria-label="TextFSM workspace" className="space-y-4" onKeyDown={(event) => {
      if (event.key === "Enter" && (event.ctrlKey || event.metaKey) && !event.defaultPrevented) {
        event.preventDefault();
        void parse();
      }
    }}>
      <div className="grid min-w-0 gap-4 md:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <label htmlFor="cli-output" className="text-sm font-medium">CLI output</label>
          <Textarea id="cli-output" className="min-h-52 font-mono" placeholder="Paste device command output" value={text}
            onChange={(event) => { invalidate(); setText(event.target.value); }} spellCheck={false} />
        </div>
        <div className="min-w-0 space-y-2">
          <label htmlFor="fsm-template" className="text-sm font-medium">TextFSM template</label>
          <Textarea id="fsm-template" className="min-h-52 font-mono" value={template}
            onChange={(event) => { invalidate(); setTemplate(event.target.value); }} spellCheck={false} />
          <button type="button" className="text-sm text-muted-foreground underline underline-offset-4" onClick={loadExample}>Start from an example</button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button disabled={!ready || working} onClick={() => void parse()} aria-describedby="parse-shortcut">Parse</Button>
        <span id="parse-shortcut" className="sr-only">Control or Command plus Enter</span>
        {working && <Button variant="outline" onClick={() => client.cancel()}>Cancel</Button>}
        <Feedback outcome={outcome} working={working} />
      </div>
      {outcome?.status === "ok" && outcome.rows.length > 0 && <Results key={request.current} result={outcome} />}
    </section>
  );
}
