# Architecture and data model

The console uses C++17 and a sorted map keyed by roll number. The browser uses static HTML, CSS and JavaScript with a validated JSON array stored under edunexus.roster.v1. The two entry points have independent state.

```mermaid
flowchart LR
    User --> CLI["C++ console"]
    CLI --> Model["In-process ordered map"]
    User --> UI["Browser dashboard"]
    UI --> JS["Validation, filters and statistics"]
    JS --> Storage["Origin local storage"]
    Pages["GitHub Pages"] --> UI
```

| Field | Type | Validation |
| --- | --- | --- |
| roll | Integer | 1–999999999, unique |
| name | String | Trimmed, 1–120 UTF-16 code units in the browser or bytes in the console |
| age | Integer | 1–130 |

```mermaid
erDiagram
    STUDENT {
      int roll PK
      string name
      int age
    }
```

The console map supports logarithmic key lookup and mutation. The browser scans records for statistics and search, then sorts the matching rows. Browser writes replace one storage value. Same-origin tabs refresh only after validating an incoming snapshot. An unreadable snapshot preserves the current roster and any open form; the affected tab reports the problem and stops writing until a valid storage change arrives. A cleared storage key returns the demo to its fictional starter data. Simultaneous edits can still overwrite one another, so use one editing tab for the demo.

## Data flow

```mermaid
flowchart LR
    BrowserUser["Browser user"] -->|"Student input or search query"| Roster["Roster controller"]
    Roster -->|"Validated snapshot"| Local[("Browser local storage")]
    Local -->|"Stored snapshot"| Roster
    Roster -->|"Filtered rows and whole-roster statistics"| BrowserUser
    TerminalUser["Terminal user"] -->|"Menu choices and record fields"| Command["Console controller"]
    Command <-->|"Record lookup and mutation"| Memory[("Process memory")]
    Command -->|"Record details or status"| TerminalUser
```
