import { expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import Page, { metadata } from "./page";

it("serves the discoverable page at its canonical sitemap URL", () => {
  expect(Page().type).toBe("main");
  const url = "https://packetory.dev/tools/textfsm";
  expect(metadata.alternates?.canonical).toBe(url);
  expect(metadata.openGraph?.url).toBe(url);
  expect(sitemap()).toContainEqual({ url });
});
