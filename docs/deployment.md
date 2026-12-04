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

Dispatch **Validate and deploy** from main with **Publish v1.0.0** enabled to publish the validated SHA. Use the release SHA, workflow logs and HTTP responses to verify the outcome. Pages is expected at [EduNexus](https://brajesh31-dev.github.io/EduNexus/). The build workflow does not use deployment secrets. Dependabot tracks Docker, Actions and npm inputs.

Scheduled README refresh runs at 09:00 and 21:00 IST, subject to GitHub scheduling. It updates actual repository counts, the latest stable release, and GitHub validation and deployment states. The bot commits only changes to the status block.
