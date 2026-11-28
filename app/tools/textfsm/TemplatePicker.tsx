"use client";

import { useEffect, useRef, useState } from "react";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createTemplateCatalog, type TemplateEntry } from "@/lib/textfsm/catalog";

type Catalog = ReturnType<typeof createTemplateCatalog>;
export type CatalogTemplate = Awaited<ReturnType<Catalog["template"]>>;

function PickerResults({ catalog, onChoose }: { catalog: Catalog; onChoose: (value: CatalogTemplate) => void }) {
  const [query, setQuery] = useState("");
  const [retry, setRetry] = useState(0);
  const [search, setSearch] = useState<{ query: string; entries?: TemplateEntry[] }>();
  const [selection, setSelection] = useState<"idle" | "loading" | "error">("idle");
  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    let current = true;
    void catalog.search(query).then(
      (entries) => { if (current) setSearch({ query, entries }); },
      () => { if (current) setSearch({ query }); },
    );
    return () => { current = false; };
  }, [catalog, query, retry]);

  useEffect(() => () => pending.current?.abort(), []);

  async function select(entry: TemplateEntry) {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setSelection("loading");
    try {
      const value = await catalog.template(entry.id, controller.signal);
      if (!controller.signal.aborted) {
        setSelection("idle");
        onChoose(value);
      }
    } catch {
      if (!controller.signal.aborted) setSelection("error");
    }
  }

  const current = search?.query === query ? search : undefined;
  const shown = current?.entries?.slice(0, 50);

  return (
    <>
      <label htmlFor="textfsm-template-search" className="sr-only">Search by platform or command</label>
      <Input id="textfsm-template-search" placeholder="e.g. Cisco IOS show ip interface brief"
        value={query} onChange={(event) => {
          pending.current?.abort();
          setSelection("idle");
          setQuery(event.target.value);
        }} />
      {!current && <p role="status" className="text-sm text-muted-foreground">Loading templates…</p>}
      {current && !shown && (
        <div className="flex items-center justify-between gap-2">
          <p role="status" className="text-sm text-muted-foreground">Could not load the catalog.</p>
          <Button variant="outline" size="sm" onClick={() => { setSearch(undefined); setRetry(retry + 1); }}>Retry</Button>
        </div>
      )}
      {shown?.length === 0 && <p role="status" className="text-sm text-muted-foreground">No matching templates. Try a shorter search.</p>}
      {!!shown?.length && (
        <ul className="max-h-[44dvh] overflow-y-auto rounded-md border">
          {shown.map((entry) => (
            <li key={entry.id} className="border-b last:border-b-0">
              <button type="button" className="block w-full px-3 py-2.5 text-left hover:bg-accent focus-visible:bg-accent"
                onClick={() => void select(entry)}>
                <span className="block text-xs text-muted-foreground">{entry.platform}</span>
                <span className="block break-words font-medium">{entry.command}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {current?.entries && current.entries.length > 50 && <p className="text-xs text-muted-foreground">Showing 50 of {current.entries.length}. Search to narrow the list.</p>}
      {selection === "loading" && <p role="status" className="text-sm text-muted-foreground">Loading template…</p>}
      {selection === "error" && <p role="status" className="text-sm text-destructive">Could not load that template. Select it again to retry.</p>}
    </>
  );
}

export function TemplatePicker({ onChoose }: { onChoose: (value: CatalogTemplate) => boolean }) {
  const [catalog] = useState(createTemplateCatalog);
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild><Button variant="outline" size="sm">Browse templates</Button></Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45" />
        <Dialog.Content onOpenAutoFocus={(event) => {
          const input = document.getElementById("textfsm-template-search");
          if (input) {
            event.preventDefault();
            input.focus();
          }
        }} className="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 space-y-3 rounded-xl border bg-popover p-4 text-popover-foreground shadow-xl sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Dialog.Title className="text-lg font-semibold">Browse templates</Dialog.Title>
            <Dialog.Close asChild><Button variant="ghost" size="sm">Close</Button></Dialog.Close>
          </div>
          <Dialog.Description className="text-sm text-muted-foreground">Search the Network to Code template catalog by platform or command.</Dialog.Description>
          {open && <PickerResults catalog={catalog} onChoose={(value) => { if (onChoose(value)) setOpen(false); }} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
