# TextFSM Parser Trial Research

- [PacketCoders](https://tools.packetcoders.io/textfsm-parser/) already offers an examples picker. Packetory's opportunity is clearer parse feedback and editing help in a compact workspace.
- [NTC's index](https://raw.githubusercontent.com/networktocode/ntc-templates/master/ntc_templates/templates/index) maps templates to platforms and command patterns. Build readable search labels from a pinned release and load individual templates on selection. Retain the [Apache 2.0 license](https://github.com/networktocode/ntc-templates/blob/master/LICENSE).
- [Google TextFSM](https://pypi.org/project/textfsm/2.1.0/#files) ships as a pure Python wheel. Try it in a [Pyodide browser worker](https://pyodide.org/en/stable/usage/webworker.html), using Packetory's Text Diff worker as a local precedent.
- [Pyodide's published measurements](https://github.com/pyodide/pyodide/issues/6032) indicate a multi-megabyte runtime. Measure cold and warm parsing on desktop and mobile before deciding whether to keep the trial.
- A lightweight path to writing templates is a working example and context-aware snippets. Rule tracing needs additional research because values can carry forward across input lines. AI drafting and tracing are outside the trial scope.
