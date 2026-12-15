# Browser and console guide

Open the Pages site or use the [local server](../INSTALLATION.md). The demo starts with four fictional students. Search matches a name fragment or roll-number substring. Age filters combine with the search. Dashboard statistics cover the entire roster.

Choose **Add student** and enter a unique roll number, name and age. Choose **Edit** or **Delete** in a row. Escape cancels the open dialog. Browser settings can clear saved data and restore the demo on reload.

### If the roster cannot be saved

A storage warning means changes apply only in the current tab. If another tab produces unreadable data, the roster and any open form stay as they were. Do not rely on unsaved edits surviving a reload. A valid storage update from another tab replaces the roster, or clearing the site data restores the fictional sample. Use one editing tab to avoid replacing another tab’s changes.

Start the console and choose a numbered action. Searches, updates and deletes identify a student by roll number. During update, use 0 for unchanged roll number or age and a blank name to keep the current name. Confirm deletion by typing yes. The terminal list sorts by roll number.

```mermaid
flowchart TD
    User((User)) --> Add([Add a student])
    User --> Find([List or search])
    User --> Edit([Edit a student])
    User --> Remove([Delete a student])
    User --> Stats([View browser statistics])
```

```mermaid
sequenceDiagram
    actor User
    participant Form
    participant Roster
    participant Storage
    User->>Form: Enter and submit a student
    Form->>Roster: Validate fields and roll uniqueness
    alt Invalid
        Roster-->>User: Show correction in the open form
    else Valid
        Roster->>Storage: Save updated browser snapshot
        Storage-->>Roster: Success or storage error
        Roster-->>User: Refresh dashboard and announce result
    end
```

## Mutation workflow

```mermaid
flowchart TD
    Start["Choose add, edit or delete"] --> Intent{"Delete?"}
    Intent -->|Yes| Confirm{"Confirmed?"}
    Confirm -->|No| End["Keep roster"]
    Confirm -->|Yes| Apply["Apply mutation"]
    Intent -->|No| Valid{"Valid fields and unique roll?"}
    Valid -->|No| Correct["Ask for correction"]
    Correct --> Valid
    Valid -->|Yes| Apply
    Apply --> Refresh["Display result and updated roster"]
```

## Practice the same roster task in both tools

Use a fictional record such as roll **210**, name **Riley Example**, age **20**. Work in one browser tab, or open a separate console with the demo fixture. Neither tool reads the other's roster.

1. Add the sample record and list or find it. The console searches the exact roll number; in the browser, try a name fragment and then a roll-number substring.
2. Edit the example age and leave its roll number unchanged. In the console, follow the update prompts and use the documented unchanged-field values. In the browser, check the updated row and the roster-wide statistics separately.
3. Open the delete confirmation, then cancel. Search again and confirm the record remains. Repeat and confirm deletion only on your fictional record.
4. Reload the browser tab, or restart the console. The browser can retain edits in the same profile when storage is available. The console starts a fresh in-memory session; using its demo option reloads the fixture, not your last edits.

If saving fails, finish the exercise in the current tab and do not assume that a reload will recover the work. Do not enter real students' details to verify these steps. See [privacy](../PRIVACY.md) for a safe way to reset the demo and [accessibility](../ACCESSIBILITY.md) for keyboard checks.
