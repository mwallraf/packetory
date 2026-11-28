const VERSION = "9.4.0";
const ROOT = `/textfsm/ntc/${VERSION}/`;
const TEMPLATE_ID = /^[A-Za-z0-9_.-]+\.textfsm$/;

export type TemplateEntry = {
  id: string;
  platform: string;
  platformId: string;
  command: string;
  aliases: string[];
};

function isEntry(value: unknown): value is TemplateEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as Partial<TemplateEntry>;
  return typeof entry.id === "string" && TEMPLATE_ID.test(entry.id) &&
    typeof entry.platform === "string" && typeof entry.platformId === "string" &&
    typeof entry.command === "string" && Array.isArray(entry.aliases) &&
    entry.aliases.every((alias) => typeof alias === "string");
}

export function searchTemplates(entries: readonly TemplateEntry[], query: string) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return entries.filter(({ platform, platformId, command, aliases }) => {
    const label = [platform, platformId, command, ...aliases].join(" ").toLowerCase();
    return terms.every((term) => label.includes(term));
  });
}

export function createTemplateCatalog(fetchAsset: typeof fetch = fetch) {
  let manifest: Promise<ReadonlyMap<string, TemplateEntry>> | undefined;

  function load() {
    manifest ??= (async () => {
      const response = await fetchAsset(`${ROOT}index.json`);
      if (!response.ok) throw new Error("NTC catalog unavailable");
      const data = await response.json();
      if (data?.version !== VERSION || !Array.isArray(data.entries) || !data.entries.every(isEntry)) {
        throw new Error("Invalid NTC catalog");
      }
      const entries = new Map<string, TemplateEntry>(data.entries.map((entry: TemplateEntry) => [entry.id, entry]));
      if (entries.size !== data.entries.length) throw new Error("Duplicate template IDs");
      return entries;
    })().catch((error) => {
      manifest = undefined;
      throw error;
    });
    return manifest;
  }

  return {
    async search(query: string) {
      return searchTemplates([...(await load()).values()], query);
    },
    async template(id: string, signal?: AbortSignal) {
      if (!TEMPLATE_ID.test(id)) throw new Error("Invalid template ID");
      const entry = (await load()).get(id);
      if (!entry) throw new Error("Unknown template");
      const response = await fetchAsset(`${ROOT}${id}`, { signal });
      if (!response.ok) throw new Error("NTC template unavailable");
      return { entry, text: await response.text(), version: VERSION };
    },
  };
}
