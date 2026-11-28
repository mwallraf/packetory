import { afterEach, expect, it, vi } from "vitest";
import { TextFsmSmoke } from "./TextFsmSmoke";
import Page, { metadata } from "./page";

afterEach(() => vi.unstubAllEnvs());

it("returns Next.js not-found unless the smoke harness is enabled explicitly", () => {
  vi.stubEnv("TEXTFSM_SMOKE", undefined);
  expect(Page).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  vi.stubEnv("TEXTFSM_SMOKE", "1");
  expect(Page().type).toBe(TextFsmSmoke);
  expect(metadata.robots).toEqual({ index: false, follow: false });
});
