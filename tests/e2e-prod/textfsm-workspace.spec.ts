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
