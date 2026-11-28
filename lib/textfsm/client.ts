import { exceedsInputLimit, PARSE_TIMEOUT_MS, STARTUP_TIMEOUT_MS } from "./limits";
import type { TextFsmInput, TextFsmOutcome, TextFsmReply } from "./types";

function createWorker() {
  return new Worker(new URL("./textfsm.worker.ts", import.meta.url), { type: "module" });
}

export function createTextFsmClient(makeWorker = createWorker) {
  let worker: Worker | undefined;
  let ready = false;
  let pending: {
    input: TextFsmInput;
    resolve: (result: TextFsmOutcome) => void;
    timer?: ReturnType<typeof setTimeout>;
  } | undefined;

  function finish(outcome: TextFsmOutcome, reset = false) {
    const request = pending;
    pending = undefined;
    clearTimeout(request?.timer);
    if (reset) {
      worker?.terminate();
      worker = undefined;
      ready = false;
    }
    request?.resolve(outcome);
  }

  function send() {
    if (!pending || !worker) return;
    clearTimeout(pending.timer);
    pending.timer = setTimeout(() => finish({ status: "error", code: "timeout" }, true), PARSE_TIMEOUT_MS);
    worker.postMessage(pending.input);
  }

  return {
    parse(input: TextFsmInput): Promise<TextFsmOutcome> {
      if (pending) finish({ status: "cancelled" }, true);
      if (exceedsInputLimit(input)) return Promise.resolve({ status: "error", code: "input-limit" });
      return new Promise((resolve) => {
        pending = { input, resolve };
        try {
          if (!worker) {
            const active = makeWorker();
            worker = active;
            const fail = () => {
              if (worker === active) finish({ status: "error", code: "runtime" }, true);
            };
            active.onerror = fail;
            active.onmessageerror = fail;
            active.onmessage = ({ data }: MessageEvent<TextFsmReply>) => {
              if (worker !== active) return;
              if (data.status === "ready") {
                ready = true;
                try { send(); } catch { fail(); }
                return;
              }
              finish(data, data.status === "error" && data.code === "runtime");
            };
          }
          if (ready) send();
          else pending.timer = setTimeout(() => finish({ status: "error", code: "timeout" }, true), STARTUP_TIMEOUT_MS);
        } catch {
          finish({ status: "error", code: "runtime" }, true);
        }
      });
    },
    cancel() {
      if (pending) finish({ status: "cancelled" }, true);
    },
    dispose() {
      finish({ status: "cancelled" }, true);
    },
  };
}
