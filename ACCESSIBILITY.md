# Accessibility

The roster uses labeled fields, visible focus, a skip link, table headings, native modal dialogs, status announcements and reduced-motion support. Playwright runs axe on the mobile page and the edit form. Manual screen-reader testing and formal conformance certification are outstanding. Include browser, assistive technology and steps in accessibility reports.

## Review the roster by task

| Task | What to try with the keyboard |
| --- | --- |
| Reach the roster | Activate the skip link and check that focus moves to the main workspace. |
| Add a fictional record | Navigate to each input, try a missing or invalid value, then correct it. The form should preserve usable focus and explain the correction. |
| Edit or delete | Open the row action for the intended fictional student. Confirm the form or confirmation names the right action, press Escape to cancel, and verify focus returns to a useful control. |
| Filter and read results | Use a name fragment and an age filter. Check the table headings, empty result text, and that dashboard totals are still understood as roster-wide. |
| Use a narrow or zoomed viewport | Review focus visibility, table scrolling and dialog actions without relying on color or animation alone. |

For a manual report, include browser, viewport or zoom, input method, and the first blocked action. Use fictional values, not real student records or screenshots containing personal data. This checklist supplements the browser and axe tests; it is not a claim of full assistive-technology coverage.
