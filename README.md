<p align="center"><img src="site/banner.svg" alt="EduNexus Student Management System" width="640"></p>

# EduNexus

[![Validate and deploy](https://github.com/brajesh31-dev/EduNexus/actions/workflows/validate.yml/badge.svg)](https://github.com/brajesh31-dev/EduNexus/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

EduNexus is a portable C++17 console application and browser demonstration for managing a synthetic student roster. Maintained by [Brajesh Kumar](https://github.com/brajesh31-dev).

- [🎓 Demo and features](#demo-and-features)
- [🛠 Installation and usage](#installation-and-usage)
- [🧱 Architecture and interfaces](#architecture-and-interfaces)
- [🧪 Testing and deployment](#testing-and-deployment)
- [🤝 Support and licensing](#support-and-licensing)

## Demo and features

[🎓 Open the browser demo](https://brajesh31-dev.github.io/EduNexus/) · [View releases](https://github.com/brajesh31-dev/EduNexus/releases)

![EduNexus dashboard showing four fictional students and aggregate age statistics](site/roster.png)

| Capability | Console | Browser |
| --- | --- | --- |
| Add, list, search, edit and delete | Menu, keyed by roll number | Forms, table and confirmation dialog |
| Search and filter | Exact roll number | Name or roll substring, plus age group |
| Statistics | — | Count, mean age and range |
| Persistence | Lifetime of the process | Per browser profile and origin |
| Sample data | Optional --demo | Preloaded fictional roster |

## Installation and usage

Install CMake 3.20 or later and a C++17 compiler, then configure and run the tests.

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build --config Release
ctest --test-dir build -C Release --output-on-failure
```

Run build/edunexus --demo with a single-config generator or build/Release/edunexus.exe --demo with Visual Studio. Choose an action from the menu. The [installation guide](INSTALLATION.md) covers browser and Docker setup. The [user guide](docs/user-guide.md) covers each roster action and includes a [worked console and browser comparison](docs/user-guide.md#practice-the-same-roster-task-in-both-tools).

## Architecture and interfaces

The console uses C++17 and a map. The website uses HTML, CSS, JavaScript and browser local storage. A record has a unique integer roll number, a name and an age. The [data model](docs/architecture.md) documents limits and runtime behavior. The [developer guide](docs/developer-guide.md) describes the CLI, static serving and stored data format. There are no runtime secrets, HTTP CRUD endpoints or sign-in.

```text
src/          Portable C++ application
site/         GitHub Pages app and brand assets
tests/        Console, browser and documentation checks
docs/         Technical, user and academic guides
.github/      Workflows, ownership and contribution templates
```

## Testing and deployment

CTest checks console CRUD and invalid input. Playwright and axe cover browser CRUD, persistence, cross-tab storage recovery, filters, theme, keyboard focus and selected accessibility rules. GitHub Actions validates main and confirms the deployed Pages revision and served app files. The browser and terminal rosters are independent; use the demo with fictional records only. CodeQL analyzes C++ and JavaScript, and Dependabot tracks development dependencies.

See [deployment and release](docs/deployment.md), [technical documentation](docs/README.md) and the [academic presentation](docs/academic.md).

<!-- status:start -->
- Stars and forks — 0 / 0
- Latest stable release — [v1.0.0](https://github.com/brajesh31-dev/EduNexus/releases/tag/v1.0.0)
- Latest completed validation workflow — [success](https://github.com/brajesh31-dev/EduNexus/actions/runs/49490710907)
- Validation jobs — console windows-latest (success), web (success), codeql / analyze c-cpp manual (success), codeql / analyze javascript-typescript none (success), console ubuntu-latest (success)
- Latest [Pages deployment](https://github.com/brajesh31-dev/EduNexus/deployments/github-pages) — success
<!-- status:end -->

## Support and licensing

Use fictional records. See [privacy](PRIVACY.md), [security reporting](SECURITY.md), [accessibility](ACCESSIBILITY.md), [FAQ](FAQ.md) and [troubleshooting](TROUBLESHOOTING.md). Read the [roadmap](ROADMAP.md) and [contribution guide](CONTRIBUTING.md) to propose changes.

MIT applies to authorized original contributions. See [LICENSE](LICENSE), [NOTICE](NOTICE.md) and [third-party licensing](THIRD_PARTY_LICENSES.md).
