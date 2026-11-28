import { describe, expect, it } from "vitest";
import { ICONS, assertToolIcon } from "@/components/ToolCard";
import { getSortedTools, getToolBySlug, tools } from "./registry";

describe("tools/registry", () => {
  it("contains the active tool entries", () => {
    expect(tools).toHaveLength(10);
    const slugs = tools.map((t) => t.slug).sort();
    expect(slugs).toEqual(["bgp", "config", "diff", "dns", "hash", "mac", "password", "subnet", "textfsm", "uuid"]);
  });

  it("getSortedTools() sorts by featured desc, then name asc (case-insensitive)", () => {
    const sorted = getSortedTools();
    expect(sorted.map((t) => t.slug)).toEqual([
      "subnet",
      "uuid",
      "bgp",
      "config",
      "dns",
      "hash",
      "mac",
      "password",
      "diff",
      "textfsm",
    ]);
  });

  it("ties within the same featured group break by case-insensitive name localeCompare", () => {
    // Featured group: IP Subnet Calculator vs UUID Generator -> "IP Subnet..." < "UUID..." asc
    // Non-featured tools sort alphabetically by their full names.
    const sorted = getSortedTools();
    const featured = sorted.filter((t) => t.featured);
    const notFeatured = sorted.filter((t) => !t.featured);

    const featuredNames = featured.map((t) => t.name);
    const sortedFeaturedNames = [...featuredNames].sort((a, b) =>
      a.toLowerCase().localeCompare(b.toLowerCase())
    );
    expect(featuredNames).toEqual(sortedFeaturedNames);

    const notFeaturedNames = notFeatured.map((t) => t.name);
    const sortedNotFeaturedNames = [...notFeaturedNames].sort((a, b) =>
      a.toLowerCase().localeCompare(b.toLowerCase())
    );
    expect(notFeaturedNames).toEqual(sortedNotFeaturedNames);
  });

  it("all registered tools are active", () => {
    const statuses = Object.fromEntries(
      tools.map((tool) => [tool.slug, tool.status])
    );
    expect(statuses).toEqual({
      uuid: "active",
      subnet: "active",
      dns: "active",
      mac: "active",
      hash: "active",
      config: "active",
      password: "active",
      diff: "active",
      textfsm: "active",
      bgp: "active",
    });
  });

  it("getToolBySlug() returns the matching entry or undefined", () => {
    expect(getToolBySlug("uuid")?.name).toBe("UUID Generator");
    expect(getToolBySlug("hash")?.name).toBe("Hash Generator");
    expect(getToolBySlug("diff")).toMatchObject({
      name: "Text Diff",
      shortName: "Diff",
      category: "web",
      icon: "FileDiff",
      clientOnly: true,
      featured: false,
    });
    expect(getToolBySlug("does-not-exist")).toBeUndefined();
  });

  it("hash description makes no privacy claim beyond 'in your browser' (D-27, T-09-25)", () => {
    const description = getToolBySlug("hash")?.description.toLowerCase() ?? "";
    expect(description).toContain("in your browser");
    for (const forbidden of [
      "tracking",
      "never leaves",
      "never stored",
      "never sent",
      "private",
      "100%",
    ]) {
      expect(description).not.toContain(forbidden);
    }
  });

  it("every registered icon has an explicit ICONS entry (CFG-03)", () => {
    for (const tool of tools) {
      expect(Object.hasOwn(ICONS, tool.icon), `${tool.slug}: ${tool.icon}`).toBe(true);
      expect(() => assertToolIcon(tool.icon)).not.toThrow();
    }
  });

  it("Config uses FileTerminal and no two tools share an icon (CFG-03)", () => {
    expect(getToolBySlug("config")?.icon).toBe("FileTerminal");
    expect(new Set(tools.map((t) => t.icon)).size).toBe(tools.length);
  });
});
