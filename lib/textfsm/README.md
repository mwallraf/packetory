# TextFSM trial assets

The browser fetches the versioned assets in `public/textfsm` from Packetory on demand. To run the production smoke harness locally, use `npm run test:e2e:prod -- tests/e2e-prod/textfsm.spec.ts`.

To reproduce the checked-in assets, obtain these upstream releases and run the preparation scripts from the repository root. Both scripts verify the source hashes before extracting files.

- [Pyodide 0.29.3 release archive](https://github.com/pyodide/pyodide/releases/tag/0.29.3) and [license](https://github.com/pyodide/pyodide/blob/0.29.3/LICENSE)
- [TextFSM 2.1.0 wheel](https://pypi.org/project/textfsm/2.1.0/#files), including its license files
- [NTC Templates 9.4.0 wheel](https://pypi.org/project/ntc-templates/9.4.0/#files)

```sh
node scripts/prepare-textfsm-runtime.mjs pyodide-0.29.3.tar.bz2 textfsm-2.1.0-py2.py3-none-any.whl LICENSE
python3 scripts/prepare-ntc-templates.py ntc_templates-9.4.0-py3-none-any.whl
```

The catalog exposes individual editable templates. The index can associate a command with several templates. Each referenced file appears separately, and alternative command patterns remain searchable as plain text.

The Cisco IOS fixture in `tests/fixtures/textfsm` comes from the [NTC v9.4.0 fixture directory](https://github.com/networktocode/ntc-templates/tree/v9.4.0/tests/cisco_ios/show_ip_interface_brief) and is covered by the license shipped with the snapshot.
