# Try the TextFSM parser locally

On trial/textfsm-parser, start the opt-in workspace on loopback.

```sh
TEXTFSM_TRIAL=1 npm run dev -- --hostname 127.0.0.1 --port 3102
```

Open [the TextFSM trial](http://127.0.0.1:3102/tools/textfsm). Choose **Start from an example**, then **Parse**. Try **Copy JSON**, open **Insert snippet** and undo an insertion, or use **Browse templates** to find Cisco IOS show ip interface brief. The picker replaces only the template, after confirmation when applicable.

## Production browser measurements

| Chromium scenario | First parse to visible rows | Repeat parse |
| --- | ---: | ---: |
| Desktop light, 1366 × 850, loopback | 821 ms | 51 ms |
| Mobile dark, 390 × 844, throttled | 5,910 ms | 68 ms |
| Narrow light, 320 × 700, loopback | 1,326 ms | 61 ms |

Each first parse ran in a fresh browser context. The mobile scenario emulated 10 Mbps download, 75 ms latency, and 4× CPU slowdown. These are desktop Chromium measurements, including the mobile emulation. The shipped runtime directory occupies 12.34 MB before HTTP compression, including licenses. The first parse loads the runtime and later parses reuse it in the worker. Cold loading on a slower connection is the main tradeoff for the keep-or-skip decision.

The production suite captures full-page screenshots in test-results/textfsm-workspace-reviews-*/workspace.png, also attached to the Playwright test output. All three widths passed the document overflow assertion. The local route stays behind TEXTFSM_TRIAL and the work resides on the local branch.
