import { afterEach, expect, it, vi } from "vitest";
import Page, { metadata } from "./page";

afterEach(() => vi.unstubAllEnvs());

it("requires the trial flag and keeps the route out of search indexing", () => {
  vi.stubEnv("TEXTFSM_TRIAL", undefined);
  expect(Page).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  vi.stubEnv("TEXTFSM_TRIAL", "1");
  expect(Page().type).toBe("main");
  expect(metadata.robots).toEqual({ index: false, follow: false });
});
