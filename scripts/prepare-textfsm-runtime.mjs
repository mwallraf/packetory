import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { copyFile, mkdir, readdir } from "node:fs/promises";
import { execFileSync } from "node:child_process";

const [archive, wheel, license] = process.argv.slice(2);
if (!archive || !wheel || !license) {
  throw new Error("Pass the Pyodide 0.29.3 release archive, TextFSM 2.1.0 wheel and Pyodide LICENSE.");
}

async function verify(path, expected) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  if (hash.digest("hex") !== expected) throw new Error(`Checksum mismatch: ${path}`);
}

await verify(archive, "458e8ddbcbb6e21037d3237cd5c5146c451765bc738dfa2249ff34c5140331e4");
await verify(wheel, "55886490474890fa09ade0e8c9555a913fd325724842293364dc44ea705b3616");

await verify(license, "1f256ecad192880510e84ad60474eab7589218784b9a50bc7ceee34c2b91f1d5");

const target = "public/textfsm/runtime/0.29.3";
await mkdir(target, { recursive: true });
const members = execFileSync("tar", ["-tjf", archive], { encoding: "utf8" }).split("\n");
const filenames = ["pyodide.mjs", "pyodide-lock.json", "pyodide.asm.wasm", "python_stdlib.zip"];
const support = members.filter((name) => /^pyodide\/(pyodide\.asm\.(js|mjs)|[^/]*(LICENSE|NOTICE)[^/]*)$/i.test(name));
execFileSync("tar", ["-xjf", archive, "-C", target, "--strip-components", "1", ...filenames.map((name) => `pyodide/${name}`), ...support]);
await copyFile(wheel, `${target}/textfsm-2.1.0-py2.py3-none-any.whl`);
await copyFile(license, `${target}/LICENSE`);
console.log(await readdir(target));
