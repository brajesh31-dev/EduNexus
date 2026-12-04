# Installation

Install CMake 3.20+ and a compiler with C++17 integer from_chars support. Use a development shell for MSVC.

    cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
    cmake --build build --config Release
    ctest --test-dir build -C Release --output-on-failure

Run build/edunexus on a single-config generator, or build/Release/edunexus.exe on Visual Studio. Add --demo for seed data.

For browser development, install Node.js 22+, run npm ci, then run node tests/server.cjs and visit http://127.0.0.1:8173/. For browser verification, run npx playwright install chromium and npm test. Run python tests/validate.py for repository-relative link and HTML asset checks.

For the console container, run docker build -t edunexus . and docker run --rm -it edunexus --demo.
