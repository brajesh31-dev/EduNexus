# Academic presentation

## Abstract

EduNexus modernizes a C++ student management exercise into a portable console application and a static interactive roster. Both interfaces implement student CRUD around a unique roll number. The browser adds search, filtering and descriptive statistics over a synthetic roster.

## Objectives and methodology

Preserve the original operations, validate input before applying mutations, and demonstrate deployment without handling real student records. Establish the original behavior from the supplied files, replace platform-specific console calls, design independent browser state, then exercise both entry points with reproducible tests.

## Presentation and demonstration

| Slide | Demonstrate |
| --- | --- |
| 1. Problem and objectives | Student roster CRUD and unique roll numbers |
| 2. Architecture | C++ map, browser local storage and GitHub Pages |
| 3. Implementation | Input validation, search and analytics |
| 4. Live demo | Add a fictional student, reject a duplicate, edit, refresh and delete |
| 5. Verification | Show CTest and Playwright results |
| 6. Limits and future scope | Storage isolation and potential authenticated extensions |

See the [contribution report](../CONTRIBUTION_REPORT.md) for verified individual attribution.

## Viva questions

- **Why a keyed map?** It enforces one value per roll number and supports ordered iteration.
- **How is a duplicate edit handled?** Validation checks the replacement roll number before updating.
- **How do the interfaces differ in persistence?** The console state lives in process memory. The web roster survives reload in the same browser origin.
- **How is an HTML-like name displayed?** JavaScript assigns it as text content.
- **What would a shared deployment need?** Identity, role and record permissions, a persistent data service and operational privacy controls.
