# Troubleshooting

| Symptom | Action |
| --- | --- |
| Compiler missing | Install a C++17-capable toolchain and configure CMake from its development shell. |
| Browser cannot save | Check site storage permissions. Use the demo in one tab until storage becomes available. |
| Empty roster | Clear the search and age filter. To restore the browser seed, clear this site’s storage. |
| Pages deployment skipped | Confirm the ref is main, validation jobs passed, and Pages uses GitHub Actions. |
| Chromium missing | Run npx playwright install chromium. |
