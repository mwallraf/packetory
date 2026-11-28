import { expect, test } from "@playwright/test";

test("runs the local example, copies JSON and invalidates stale results", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/tools/textfsm");
  await page.getByRole("button", { name: "Start from an example", exact: true }).click();
  await page.getByRole("button", { name: "Parse", exact: true }).click();
  await expect(page.getByRole("table")).toBeVisible({ timeout: 32_000 });
  await page.getByRole("button", { name: "Copy JSON" }).click();
  expect(JSON.parse(await page.evaluate(() => navigator.clipboard.readText()))).toEqual([
    { INTERFACE: "Gi0/1", STATUS: "up" },
    { INTERFACE: "Gi0/2", STATUS: "down" },
    { INTERFACE: "Gi0/3", STATUS: "up" },
  ]);
  const output = page.getByLabel("CLI output");
  await output.fill("irrelevant command output");
  await expect(page.getByRole("table")).toHaveCount(0);
  await output.press("Control+Enter");
  await expect(page.getByText(/No rows matched/)).toBeVisible();
  const template = page.getByLabel("TextFSM template", { exact: true });
  await template.fill("Value broken");
  await template.press("Control+Enter");
  await expect(page.getByText(/Check the template syntax/)).toBeVisible();
});

test("protects drafts while browsing, supports keyboard snippets, and undoes insertion", async ({ page }) => {
  await page.goto("/tools/textfsm");
  const browse = page.getByRole("button", { name: "Browse templates" });
  await browse.click();
  const search = page.getByRole("textbox", { name: "Search by platform or command" });
  await expect(search).toBeFocused();
  await search.fill("zzzz-no-template");
  await expect(page.getByText(/No matching templates/)).toBeVisible();
  await search.press("Escape");
  await expect(browse).toBeFocused();

  await page.getByRole("button", { name: "Write your own" }).click();
  const editor = page.getByRole("textbox", { name: "TextFSM template" });
  const original = "Value FIRST (\\w+)\n\nStart\n  ^start";
  await editor.fill(original);
  await page.getByLabel("CLI output").fill("keep this output");
  const insert = page.getByRole("button", { name: "Insert snippet" });
  await insert.focus();
  await insert.press("Enter");
  await page.getByRole("menuitem", { name: /Add a record rule/ }).focus();
  await page.keyboard.press("Enter");
  await expect(editor).toHaveValue(/\^PATTERN -> Record/);
  await expect(editor).toBeFocused();
  expect(await editor.evaluate((element: HTMLTextAreaElement) => element.value.slice(element.selectionStart, element.selectionEnd))).toBe("PATTERN");
  await editor.press("Control+z");
  await expect(editor).toHaveValue(original);

  await browse.click();
  await search.fill("Cisco IOS show ip interface brief");
  const candidate = page.getByRole("button", { name: "Cisco IOS show ip interface brief", exact: true });
  const dismissed = page.waitForEvent("dialog").then((dialog) => dialog.dismiss());
  await Promise.all([candidate.click(), dismissed]);
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator("#fsm-template")).toHaveValue(original);
  const accepted = page.waitForEvent("dialog").then((dialog) => dialog.accept());
  await Promise.all([candidate.click(), accepted]);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByLabel("CLI output")).toHaveValue("keep this output");
  await page.getByRole("button", { name: "Edit template" }).click();
  await expect(editor).toHaveValue(/^Value INTERFACE/);
});

for (const scenario of [
  { name: "desktop-light", width: 1366, height: 850, dark: false },
  { name: "mobile-dark", width: 390, height: 844, dark: true },
  { name: "narrow-light", width: 320, height: 700, dark: false },
]) {
  test(`reviews ${scenario.name} layout and records parse time`, async ({ page, context }, testInfo) => {
    test.setTimeout(45_000);
    await page.setViewportSize({ width: scenario.width, height: scenario.height });
    await page.emulateMedia({ colorScheme: scenario.dark ? "dark" : "light" });
    if (scenario.name === "mobile-dark") {
      const session = await context.newCDPSession(page);
      await session.send("Network.enable");
      await session.send("Network.setCacheDisabled", { cacheDisabled: true });
      await session.send("Network.emulateNetworkConditions", {
        offline: false, latency: 75, downloadThroughput: 1_250_000, uploadThroughput: 625_000,
      });
      await session.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    }
    await page.goto("/tools/textfsm");
    await page.getByRole("button", { name: "Start from an example", exact: true }).click();
    const output = page.getByLabel("CLI output");
    const parse = page.getByRole("button", { name: "Parse", exact: true });
    const table = page.getByRole("table");
    const start = Date.now();
    await parse.click();
    await expect(table).toBeVisible({ timeout: 32_000 });
    const cold = Date.now() - start;
    await output.fill("Gi0/4 up");
    const restart = Date.now();
    await parse.click();
    await expect(table.getByRole("cell", { name: "Gi0/4" })).toBeVisible();
    const warm = Date.now() - restart;
    console.log(`${scenario.name}: cold ${cold} ms, warm ${warm} ms`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(scenario.width);
    await page.evaluate(() => window.scrollTo(0, 0));
    const path = testInfo.outputPath("workspace.png");
    await page.screenshot({ path, fullPage: true });
    await testInfo.attach("workspace", { path, contentType: "image/png" });
  });
}

test("warms on input and only parses edits after live parsing is enabled", async ({ page, context }) => {
  await page.goto("/tools/textfsm");
  const live = page.getByRole("switch", { name: "Live parsing" });
  await expect(live).not.toBeChecked();
  const warm = context.waitForEvent("request", {
    predicate: (request) => request.url().endsWith("/pyodide.mjs"),
  });
  await page.getByLabel("CLI output").fill("Gi0/1 up");
  await warm;
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Start from an example", exact: true }).click();
  await expect(page.getByRole("button", { name: "Parse", exact: true })).toBeEnabled();
  await expect(page.getByRole("table")).toHaveCount(0);
  await live.click();
  await expect(page.getByRole("cell", { name: "Gi0/3" })).toBeVisible();
  await page.getByLabel("CLI output").fill("Gi0/9 down");
  await expect(page.getByRole("cell", { name: "Gi0/9" })).toBeVisible();
  await live.click();
  await page.getByLabel("CLI output").fill("Gi0/8 up");
  await expect(page.getByRole("cell", { name: "Gi0/8" }).waitFor({ timeout: 700 })).rejects.toThrow(/Timeout/);
  await page.getByRole("button", { name: "Parse", exact: true }).click();
  await expect(page.getByRole("cell", { name: "Gi0/8" })).toBeVisible();
  await page.reload();
  await expect(live).not.toBeChecked();
});
