import { readFileSync, readdirSync } from "node:fs";
import { expect, it, vi } from "vitest";
import { createTemplateCatalog } from "./catalog";

const directory = "public/textfsm/ntc/9.4.0";
const fallback = (url: string) => new Response(readFileSync(`public${url}`, "utf8"));
const target = "cisco_ios_show_ip_interface_brief.textfsm";

it("finds normalized platform and command terms and fetches only the requested template", async () => {
  const fetchAsset = vi.fn(async (url: string) => fallback(url));
  const catalog = createTemplateCatalog(fetchAsset as unknown as typeof fetch);
  expect(fetchAsset).not.toHaveBeenCalled();
  const results = await catalog.search("SHOW ip interface brief cisco ios");
  expect(results.some(({ id }) => id === target)).toBe(true);
  await expect(catalog.template(target)).resolves.toMatchObject({ version: "9.4.0", text: expect.stringMatching(/^Value INTERFACE/) });
  await expect(catalog.template("../secret.textfsm")).rejects.toThrow("Invalid template ID");
  expect(fetchAsset.mock.calls.map(([url]) => url.split("/").at(-1))).toEqual(["index.json", target]);
});

it("can retry a failed manifest request and accounts for every shipped template", async () => {
  const fetchAsset = vi.fn(async (url: string) => fallback(url));
  fetchAsset.mockResolvedValueOnce(new Response(null, { status: 503 }));
  const catalog = createTemplateCatalog(fetchAsset as unknown as typeof fetch);
  await expect(catalog.search("")).rejects.toThrow("NTC catalog unavailable");
  expect((await catalog.search("")).map(({ id }) => id).sort()).toEqual(
    readdirSync(directory).filter((filename) => filename.endsWith(".textfsm")).sort(),
  );
});
