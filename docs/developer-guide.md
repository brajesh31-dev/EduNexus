# Developer guide

- src/main.cpp owns console input, validation, sorted storage and display.
- site/index.html declares the UI, site/style.css owns layout and theme, and site/app.js owns interactions.
- tests/console.cmake runs an input transcript. tests/browser.spec.cjs exercises browser CRUD and selected axe rules. tests/validate.py checks internal links and static assets.
- CMakeLists.txt defines compiler settings and the console installation target.
- package.json and package-lock.json describe the browser verification tooling.
- Workflows are under .github/workflows.

## Interfaces and configuration

The command interface is edunexus [--demo]. Exit code 0 indicates normal completion. Invalid program arguments exit with code 2. Runtime input is accepted on stdin. The browser test server serves the root document and static assets. No HTTP CRUD endpoint, external database, required environment variable or authentication service exists in this design.

Local storage uses one roster key and one theme key. Startup validates the schema. An unreadable or invalid snapshot leaves storage untouched and enables tab-local edits. A save failure retains the edited roster in memory for the tab. Validate an incoming storage change before closing dialogs or replacing the tab state. An invalid event keeps the previous data and disables writes; any newly readable snapshot (including a missing key) re-enables persistence. The browser test covers this with two same-origin tabs using fictional records. Render names as text nodes.

```mermaid
flowchart LR
    Browser --> Entry["Anonymous page load"]
    Entry --> Read["Read browser-local roster"]
    Read --> Valid{"Valid snapshot?"}
    Valid -->|Yes| UI["Render roster"]
    Valid -->|Missing or invalid| Demo["Render synthetic starter data"]
    Demo --> UI
```

For manual verification check keyboard-only entry, Escape, duplicate roll errors, light and dark modes, narrow layout and storage-disabled behavior. For CI commands see [installation](../INSTALLATION.md) and [deployment](deployment.md).
