"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { DropdownMenu } from "radix-ui";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { NumberedTextarea } from "./NumberedTextarea";
import { createTextFsmClient } from "@/lib/textfsm/client";
import type { TextFsmOutcome } from "@/lib/textfsm/types";
import { example } from "./example";
import { Feedback, Results } from "./Results";
import { TemplatePicker, type CatalogTemplate } from "./TemplatePicker";
import { insertSnippet, snippets, type Snippet } from "./snippets";

export function TextFsmWorkspace() {
  const [client] = useState(createTextFsmClient);
  const [text, setText] = useState("");
  const [template, setTemplate] = useState("");
  const [editorOpen, setEditorOpen] = useState(false);
  const [selected, setSelected] = useState<CatalogTemplate>();
  const [undo, setUndo] = useState<{ text: string; start: number; end: number }>();
  const [snippetNote, setSnippetNote] = useState("");
  const editor = useRef<HTMLTextAreaElement>(null);
  const focusEditorAfterMenu = useRef(false);
  const [live, setLive] = useState(false);
  const liveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const liveRequest = useRef(false);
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
    clearTimeout(liveTimer.current);
    request.current++;
    busy.current = false;
    client.cancel();
    setWorking(false);
    setOutcome(undefined);
  }

  const parse = useCallback(async (automatic = false) => {
    clearTimeout(liveTimer.current);
    if (!ready || busy.current) return;
    const active = ++request.current;
    busy.current = true;
    liveRequest.current = automatic;
    setWorking(true);
    setOutcome(undefined);
    const result = await client.parse({ text, template });
    if (request.current !== active) return;
    busy.current = false;
    setWorking(false);
    liveRequest.current = false;
    setOutcome(result);
  }, [client, ready, template, text]);

  useEffect(() => {
    if (!live || !ready) return;
    liveTimer.current = setTimeout(() => void parse(true), 350);
    return () => clearTimeout(liveTimer.current);
  }, [live, parse, ready]);

  function replaceSources(nextTemplate: string, nextText?: string) {
    const replacesTemplate = !!template && template !== nextTemplate;
    const replacesOutput = nextText !== undefined && !!text && text !== nextText;
    const fields = [
      ...(replacesOutput ? ["CLI output"] : []),
      ...(replacesTemplate ? ["template"] : []),
    ];
    if (fields.length && !window.confirm(`Replace the current ${fields.join(" and ")}?`)) return false;

    invalidate();
    setTemplate(nextTemplate);
    if (nextText !== undefined) setText(nextText);
    if (nextTemplate.trim() || nextText?.trim()) client.warm();
    setUndo(undefined);
    setSnippetNote("");
    return true;
  }

  function loadExample() {
    if (!replaceSources(example.template, example.text)) return;
    setSelected(undefined);
    setEditorOpen(true);
    focusEditor();
  }

  function chooseTemplate(value: CatalogTemplate) {
    if (!replaceSources(value.text)) return false;
    setSelected(value);
    setEditorOpen(false);
    return true;
  }

  function focusEditor(start?: number, end?: number) {
    requestAnimationFrame(() => {
      editor.current?.focus();
      if (start !== undefined && end !== undefined) editor.current?.setSelectionRange(start, end);
    });
  }

  function addSnippet(kind: Snippet) {
    const start = editor.current?.selectionStart ?? template.length;
    const end = editor.current?.selectionEnd ?? start;
    const change = insertSnippet(template, start, kind);
    if (!change) {
      setSnippetNote("Place the cursor in an editable state or finish the template header, then try again.");
      return;
    }
    focusEditorAfterMenu.current = true;
    invalidate();
    setUndo({ text: template, start, end });
    setTemplate(change.text);
    setSnippetNote("");
    focusEditor(change.selectionStart, change.selectionEnd);
  }

  function undoSnippet() {
    if (!undo) return;
    invalidate();
    setTemplate(undo.text);
    focusEditor(undo.start, undo.end);
    setUndo(undefined);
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
          <label htmlFor="cli-output" className="flex min-h-7 items-center text-sm font-medium">CLI output</label>
          <NumberedTextarea id="cli-output" placeholder="Paste device command output" value={text}
            onChange={(event) => {
              invalidate();
              if (event.target.value.trim()) client.warm();
              setText(event.target.value);
            }} spellCheck={false} />
        </div>
        <div className="min-w-0 space-y-2">
          <div className="flex min-h-7 flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <label htmlFor="fsm-template" className="text-sm font-medium">TextFSM template</label>
            {editorOpen && (
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <Button variant="ghost" size="sm" className="h-7 px-2">Insert snippet <ChevronDown aria-hidden="true" /></Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content align="end" sideOffset={4}
                    className="z-50 w-64 max-w-[calc(100vw-2rem)] rounded-md border bg-popover p-1 text-sm text-popover-foreground shadow-md"
                    onCloseAutoFocus={(event) => {
                      if (focusEditorAfterMenu.current) event.preventDefault();
                      focusEditorAfterMenu.current = false;
                    }}>
                    <DropdownMenu.Item
                      className="cursor-default rounded px-2 py-2 font-medium outline-none data-highlighted:bg-accent"
                      onSelect={loadExample}>Start from an example</DropdownMenu.Item>
                    <DropdownMenu.Separator className="my-1 border-t" />
                    {Object.entries(snippets).map(([kind, snippet]) => (
                      <DropdownMenu.Item key={kind}
                        className="cursor-default rounded px-2 py-2 outline-none data-highlighted:bg-accent"
                        onSelect={() => addSnippet(kind as Snippet)}>
                        <span className="block font-medium">{snippet.label}</span>
                        <span className="block text-xs text-muted-foreground">{snippet.hint}</span>
                      </DropdownMenu.Item>
                    ))}
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            )}
          </div>
          {editorOpen ? (
            <>
              <NumberedTextarea ref={editor} id="fsm-template"
                placeholder="Paste a template or insert a snippet" value={template} spellCheck={false}
                onChange={(event) => {
                  invalidate();
                  if (event.target.value.trim()) client.warm();
                  setTemplate(event.target.value);
                  setUndo(undefined);
                  setSnippetNote("");
                }}
                onKeyDown={(event) => {
                  if (undo && event.key.toLowerCase() === "z" && (event.ctrlKey || event.metaKey) && !event.shiftKey) {
                    event.preventDefault();
                    undoSnippet();
                  }
                }} />
              {undo && <button type="button" className="text-sm underline underline-offset-4" onClick={undoSnippet}>Undo snippet</button>}
              {snippetNote && <p role="status" className="text-sm text-muted-foreground">{snippetNote}</p>}
            </>
          ) : selected ? (
            <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
              <div>
                <p className="text-xs text-muted-foreground">{selected.entry.platform} · NTC {selected.version}</p>
                <p className="mt-1 break-words font-mono text-sm font-medium">{selected.entry.command}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => { setEditorOpen(true); focusEditor(); }}>Edit template</Button>
            </div>
          ) : null}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <TemplatePicker onChoose={chooseTemplate} />
            {!editorOpen && !selected && (
              <>
                <Button variant="ghost" size="sm" onClick={() => { setEditorOpen(true); focusEditor(); }}>Write your own</Button>
                <button type="button" className="text-sm text-muted-foreground underline underline-offset-4" onClick={loadExample}>Start from an example</button>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button disabled={!ready || working} onClick={() => void parse()} aria-describedby="parse-shortcut">Parse</Button>
        <span id="parse-shortcut" className="sr-only">Control or Command plus Enter</span>
        {working && <Button variant="outline" onClick={() => client.cancel()}>Cancel</Button>}
        <label className="inline-flex items-center gap-2 text-sm">
          <Switch checked={live} onCheckedChange={(enabled) => {
            setLive(enabled);
            if (enabled) return;
            clearTimeout(liveTimer.current);
            if (busy.current && liveRequest.current) client.cancel();
          }} />
          Live parsing
        </label>
        <Feedback outcome={outcome} working={working} />
      </div>
      {outcome?.status === "ok" && outcome.rows.length > 0 && <Results result={outcome} />}
    </section>
  );
}
