"""Prepare the Packetory catalog from the pinned NTC 9.4.0 wheel."""
import csv
import hashlib
import json
from pathlib import Path
import re
import sys
from zipfile import ZipFile

VERSION = "9.4.0"
SHA256 = "4c2301c669889f128507418543ee7d401719c31490656902880e09c0b57fbc14"
PREFIX = "ntc_templates/templates/"
LABELS = {
    "cisco_ios": "Cisco IOS",
    "cisco_nxos": "Cisco NX-OS",
    "cisco_xr": "Cisco IOS XR",
    "arista_eos": "Arista EOS",
    "juniper_junos": "Juniper Junos",
}


def generate(source, target):
    if hashlib.sha256(source.read_bytes()).hexdigest() != SHA256:
        raise ValueError("NTC wheel checksum mismatch")

    with ZipFile(source) as wheel:
        entries = {}
        records = wheel.read(PREFIX + "index").decode().splitlines()
        rows = csv.DictReader(
            (line for line in records if line.strip() and not line.startswith("#")),
            skipinitialspace=True,
        )
        for row in rows:
            platform = row["Platform"].strip()
            for filename in row["Template"].strip().split(":"):
                filename = filename.strip()
                if not re.fullmatch(r"[A-Za-z0-9_.-]+\.textfsm", filename):
                    raise ValueError(f"Unexpected template filename: {filename}")
                wheel.getinfo(PREFIX + filename)
                stem = filename.removesuffix(".textfsm")
                command = stem.removeprefix(platform + "_").replace("_", " ")
                entry = {
                    "id": filename,
                    "platform": LABELS.get(platform, platform.replace("_", " ").title()),
                    "platformId": platform,
                    "command": command,
                    "aliases": [row["Command"].strip()],
                }
                if filename in entries:
                    previous = entries[filename]
                    if previous["platformId"] != platform:
                        raise ValueError(f"Conflicting platforms: {filename}")
                    entry["aliases"] = sorted(set(previous["aliases"] + entry["aliases"]))
                entries[filename] = entry

        target.mkdir(parents=True, exist_ok=True)
        for filename in entries:
            (target / filename).write_bytes(wheel.read(PREFIX + filename))
        (target / "LICENSE").write_bytes(wheel.read(f"ntc_templates-{VERSION}.dist-info/LICENSE"))
        manifest = {"version": VERSION, "entries": [entries[key] for key in sorted(entries)]}
        (target / "index.json").write_text(
            json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + "\n",
            encoding="utf-8",
        )


if __name__ == "__main__":
    generate(Path(sys.argv[1]), Path(f"public/textfsm/ntc/{VERSION}"))
