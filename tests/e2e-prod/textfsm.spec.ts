import { readFileSync } from "node:fs";

import { expect, test } from "@playwright/test";

const template = [
  "Value Filldown HOST (\\w+)",
  "Value List PORT (\\w+)",
  "Value Required NAME (\\w+)",
  "",
  "Start",
  "  ^Host \${HOST}",
  "  ^Port \${PORT}",
  "  ^Name \${NAME} -> Record",
  "",
].join("\n");
const text = "Host router\nPort eth0\nPort eth1\nName access\nPort eth2\nName trunk";
const expected = {
  status: "ok", headers: ["HOST", "PORT", "NAME"],
  rows: [["router", ["eth0", "eth1"], "access"], ["router", ["eth2"], "trunk"]],
};

test("parses with upstream semantics and reuses the local worker", async ({ page, baseURL }) => {
  const requests: { url: string; data: string | null }[] = [];
  page.context().on("request", (request) => requests.push({ url: request.url(), data: request.postData() }));
  page.on("console", (message) => {
    if (message.text().startsWith("TextFSM parse ms")) console.log(message.text());
  });
  await page.goto("/tools/textfsm-smoke");
  expect(requests.some(({ url }) => url.includes("/textfsm/runtime/"))).toBe(false);
  await page.getByLabel("Template", { exact: true }).fill(template);
  await page.getByLabel("Input").fill(text);
  await page.getByRole("button", { name: "Parse" }).click();
  await expect(page.getByTestId("result")).toHaveText(JSON.stringify(expected), { timeout: 31_000 });
  await page.getByLabel("Input").fill("Name edge");
  await page.getByRole("button", { name: "Parse" }).click();
  await expect(page.getByTestId("result")).toHaveText(JSON.stringify({ ...expected, rows: [["", [], "edge"]] }));
  expect(requests.filter(({ url }) => url.endsWith(".whl"))).toHaveLength(1);
  for (const { url, data } of requests) {
    expect(new URL(url).origin).toBe(new URL(baseURL!).origin);
    expect(data).toBeNull();
    expect(url).not.toContain("eth0");
  }
});

test("loads just the selected NTC template and parses the upstream fixture", async ({ page }) => {
  const files: string[] = [];
  page.context().on("request", (request) => {
    if (request.url().includes("/textfsm/ntc/")) files.push(new URL(request.url()).pathname.split("/").at(-1)!);
  });
  await page.goto("/tools/textfsm-smoke");
  expect(files).toEqual([]);
  await page.getByLabel("Search templates").fill("Cisco IOS show ip interface brief");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await page.getByRole("button", { name: "Cisco IOS · show ip interface brief", exact: true }).click();
  const editor = page.getByLabel("Template", { exact: true });
  await expect(editor).toHaveValue(/^Value INTERFACE/);
  expect(files).toEqual(["index.json", "cisco_ios_show_ip_interface_brief.textfsm"]);
  const fixture = readFileSync("tests/fixtures/textfsm/cisco-ios-show-ip-interface-brief.raw", "utf8");
  await page.getByLabel("Input").fill(fixture);
  const parse = page.getByRole("button", { name: "Parse", exact: true });
  const result = page.getByTestId("result");
  await parse.click();
  const rows = [
    ["Ethernet0/0", "unassigned", "up", "up"],
    ["Ethernet0/0.11", "10.0.1.38", "up", "up"],
    ["Ethernet0/0.100", "unassigned", "deleted", "down"],
    ["Ethernet0/1", "1.1.1.1", "up", "up"],
    ["Ethernet0/2", "unassigned", "administratively down", "down"],
    ["Ethernet0/3", "unassigned", "administratively down", "down"],
    ["Loopback0", "10.0.1.2", "up", "up"],
  ];
  await expect(result).toHaveText(JSON.stringify({ status: "ok", headers: ["INTERFACE", "IP_ADDRESS", "STATUS", "PROTO"], rows }), { timeout: 31_000 });
  await editor.fill((await editor.inputValue()).replaceAll("INTERFACE", "PORT"));
  await parse.click();
  await expect(result).toHaveText(JSON.stringify({ status: "ok", headers: ["PORT", "IP_ADDRESS", "STATUS", "PROTO"], rows }));
});

test("recovers from cancellation and a missed worker response", async ({ page }) => {
  await page.goto("/tools/textfsm-smoke");
  await page.getByLabel("Template", { exact: true }).fill(template);
  await page.getByLabel("Input").fill(text);
  const result = page.getByTestId("result");
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll("button"));
    buttons.find((button) => button.textContent === "Parse")!.click();
    buttons.find((button) => button.textContent === "Cancel")!.click();
  });
  await expect(result).toHaveText('{"status":"cancelled"}');
  await page.getByRole("button", { name: "Parse", exact: true }).click();
  await expect(result).toHaveText(JSON.stringify(expected), { timeout: 31_000 });

  await page.evaluate(() => {
    const send = Worker.prototype.postMessage;
    Worker.prototype.postMessage = function () {
      Worker.prototype.postMessage = send;
    };
  });
  const parse = page.getByRole("button", { name: "Parse", exact: true });
  await parse.click();
  await expect(result).toHaveText('{"status":"error","code":"timeout"}');
  await parse.click();
  await expect(result).toHaveText(JSON.stringify(expected), { timeout: 31_000 });
});
