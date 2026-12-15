# Deployment and release

Enable GitHub Actions under repository Settings → Pages → Build and deployment. main pushes run Windows/Linux console and Chromium validation. The Pages job uploads site/ after those jobs and CodeQL pass, then checks the deployed HTML and JavaScript endpoints. The site is builtless. The terminal build can run natively or in the supplied non-root Docker image.

```mermaid
flowchart LR
    Push["Push to main"] --> Validate["CTest, Playwright, axe and CodeQL"]
    Validate --> Upload["Upload site artifact"]
    Upload --> Pages["GitHub Pages"]
    Pages --> Health["HTTP health check"]
    Health --> Release["Release on explicit dispatch"]
```

## Confirm what Pages is serving

The deployment artifact contains the original static site and a generated `revision.txt`. The `pages` job compares that marker and the public HTML, CSS, and JavaScript against the exact uploaded bytes. Check the **Verify live site** step if the workflow fails; a reachable but older deployment is not a pass. You can also open [the live revision marker](https://brajesh31-dev.github.io/EduNexus/revision.txt) and compare it to the workflow commit.

## Releases and maintenance

The existing `v1.0.0` tag is published. Leave **Publish v1.0.0** off for routine workflow dispatches. Do not rerun the retired initial-release option or overwrite the tag. Any future release starts with an approved new version and uses the exact validated commit. Pages is at [EduNexus](https://brajesh31-dev.github.io/EduNexus/). The workflow uses GitHub-provided permissions, not deploy secrets. Dependabot tracks Docker, Actions, and npm; verify proposed action revisions across the console, browser, scanning, and deployment jobs before adopting them.

Scheduled README refresh runs at 09:00 and 21:00 IST, subject to GitHub scheduling. It updates actual repository counts, the latest stable release, and GitHub validation and deployment states. The bot commits only changes to the status block.
