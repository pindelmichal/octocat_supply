---
description: "Use when planning or applying code changes. Enforces minimal diffs and forbids unrelated refactors unless explicitly requested."
name: "Minimal Diff Hard Rule"
---
# Minimal Diff Hard Rule

- Make the smallest change set that satisfies the request.
- Do not refactor unrelated code, rename unrelated symbols, or reformat unrelated files.
- Keep existing naming, APIs, and project conventions unless the task requires a breaking change.
- If a broader cleanup seems necessary, stop and ask before expanding scope.
- If tests are relevant to touched code, run only targeted tests first before broader suites.
