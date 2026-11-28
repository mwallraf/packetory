import { afterEach, expect, it, vi } from "vitest";
import { createTextFsmClient } from "./client";
import { PARSE_TIMEOUT_MS } from "./limits";
import type { TextFsmReply } from "./types";

function fakeWorker() {
  const worker = {
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: null as ((event: { data: TextFsmReply }) => void) | null,
  };
  return { worker, port: worker as unknown as Worker, send: (data: TextFsmReply) => worker.onmessage?.({ data }) };
}

afterEach(() => vi.useRealTimers());

it("times out, ignores the terminated worker, and retries with a fresh worker", async () => {
  vi.useFakeTimers();
  const old = fakeWorker();
  const next = fakeWorker();
  const makeWorker = vi.fn().mockReturnValueOnce(old.port).mockReturnValueOnce(next.port);
  const client = createTextFsmClient(makeWorker);
  const input = { template: "template", text: "input" };
  const first = client.parse(input);
  old.send({ status: "ready" });
  expect(old.worker.postMessage).toHaveBeenCalledWith(input);
  await vi.advanceTimersByTimeAsync(PARSE_TIMEOUT_MS);
  await expect(first).resolves.toEqual({ status: "error", code: "timeout" });
  expect(old.worker.terminate).toHaveBeenCalledOnce();
  const retry = client.parse(input);
  old.send({ status: "cancelled" });
  next.send({ status: "ready" });
  const empty = { status: "ok", headers: ["VALUE"], rows: [] } as const;
  next.send({ ...empty, headers: [...empty.headers], rows: [] });
  await expect(retry).resolves.toEqual(empty);
  client.dispose();
});
