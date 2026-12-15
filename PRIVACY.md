# Privacy and roster storage

EduNexus is a demonstration. Use fictional records only. The roster fields are roll number, name, and age; none is sent to an EduNexus server. Hosting requests for page assets are separate from roster operations.

| Where you use the demo | What happens to the roster |
| --- | --- |
| C++ console | Records are held in memory for that process. Exiting ends the session; the optional demo flag starts from the fixture on the next run. |
| Browser with storage available | Records are stored in the browser profile and host origin under `edunexus.roster.v1`. Reloading can restore the saved records. |
| Browser when storage is unavailable | Changes apply in the current tab. A warning indicates that they should not be relied on after reload. |

The browser also saves its theme separately in `edunexus.theme`. Local storage is not an account, sync service, or secure student-record system. Other tabs or code using the same origin can share access to that origin's storage. A second EduNexus tab can replace the roster with a valid saved update, so edit in a single tab while testing.

## Reset a fictional run

A fresh browser profile avoids mixing demo data with earlier tests. To reset an existing profile without clearing other projects on the same host, close other EduNexus tabs and remove only the EduNexus keys using the browser's storage inspector, then reload. Clearing all site data for an origin may also clear data from other GitHub Pages projects hosted at that origin. The console needs no browser cleanup.

Use sample names in bug reports. Do not share personal identifiers, copies of real rosters, or browser storage exports. See the [worked exercise](docs/user-guide.md#practice-the-same-roster-task-in-both-tools) and [support](SUPPORT.md).
