import { exceedsInputLimit, RESULT_LIMIT } from "./limits";
import type { TextFsmInput, TextFsmOutcome, TextFsmReply } from "./types";

type PythonBridge = ((template: string, text: string, limit: number) => string);
type Runtime = {
  unpackArchive(bytes: ArrayBuffer, format: string, options: { extractDir: string }): void;
  runPython(source: string): PythonBridge;
};

const bridge = `
import io, json, re, sys
sys.path.insert(0, "/textfsm-wheel")
import textfsm

def parse_textfsm(template, text, limit):
    try:
        parser = textfsm.TextFSM(io.StringIO(template, newline=None))
    except (textfsm.TextFSMTemplateError, re.error) as error:
        message = str(error)
        result = {"status": "error", "code": "template", "message": message}
        match = re.search(r"Line: ([0-9]+)", message)
        if match:
            result["line"] = int(match.group(1))
        return json.dumps(result)
    try:
        rows = parser.ParseText(text)
        result = json.dumps({"status": "ok", "headers": parser.header, "rows": rows})
        if len(result) <= limit:
            return result
        return '{"status":"error","code":"result-limit"}'
    except textfsm.TextFSMError as error:
        return json.dumps({"status": "error", "code": "parse", "message": str(error)})

parse_textfsm
`;

function reply(result: TextFsmReply) {
  self.postMessage(result);
}

async function start() {
  try {
    const base = new URL("/textfsm/runtime/0.29.3/", self.location.origin);
    const moduleUrl = new URL("pyodide.mjs", base).href;
    const { loadPyodide } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ moduleUrl) as {
      loadPyodide(options: { indexURL: string }): Promise<Runtime>;
    };
    const runtime = await loadPyodide({ indexURL: base.href });
    const wheel = await fetch(new URL("textfsm-2.1.0-py2.py3-none-any.whl", base));
    if (!wheel.ok) throw new Error("TextFSM wheel unavailable");
    runtime.unpackArchive(await wheel.arrayBuffer(), "zip", { extractDir: "/textfsm-wheel" });
    const parse = runtime.runPython(bridge);
    self.onmessage = ({ data }: MessageEvent<TextFsmInput>) => {
      try {
        if (exceedsInputLimit(data)) {
          reply({ status: "error", code: "input-limit" });
          return;
        }
        reply(JSON.parse(parse(data.template, data.text, RESULT_LIMIT)) as TextFsmOutcome);
      } catch {
        reply({ status: "error", code: "runtime" });
      }
    };
    reply({ status: "ready" });
  } catch {
    reply({ status: "error", code: "runtime" });
  }
}

void start();
