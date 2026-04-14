---
description: Guidelines for generating or reviewing git commit messages in this repository. Apply when writing, suggesting, or evaluating commit messages.
applyTo: "**"
---

# Commit Message Guidelines – OctoCAT Supply

Always follow [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/).

## Format

```
<type>(<scope>): <short summary>

[optional body]

[optional footer(s)]
```

## Rules

- Header is mandatory; keep it under 72 characters.
- Use imperative mood: "add" not "added", "fix" not "fixed".
- Body explains *why*, not *what*; wrap at 100 characters.
- Separate header and body with a blank line.

## Types

`feat` | `fix` | `docs` | `style` | `refactor` | `perf` | `test` | `build` | `ci` | `chore` | `revert`

## Scopes

| Scope        | Area                                                  |
|--------------|-------------------------------------------------------|
| `api`        | Express API (`api/src/`)                              |
| `frontend`   | React + Vite UI (`frontend/src/`)                     |
| `db`         | Migrations, seeds, db config                          |
| `routes`     | Route handlers (`api/src/routes/`)                    |
| `repo`       | Repository layer (`api/src/repositories/`)            |
| `models`     | Data models / types (`api/src/models/`)               |
| `components` | React components (`frontend/src/components/`)         |
| `context`    | React context providers (`frontend/src/context/`)     |
| `auth`       | Authentication / authorization                        |
| `infra`      | Docker, deployment scripts                            |
| `docs`       | Files under `docs/`                                   |
| `deps`       | Dependency-only updates                               |

Omit scope when a change spans multiple areas.

## Breaking Changes

Use `!` after type/scope and a `BREAKING CHANGE:` footer:

```
feat(api)!: rename /suppliers/:id/status to /suppliers/:id/state

BREAKING CHANGE: clients must update the endpoint path before deploying.
```

## Good Examples

```
feat(routes): add POST /orders/:id/cancel endpoint
fix(repo): handle null address in getBranchById
test(repo): add coverage for suppliersRepo.getByStatus
refactor(components): extract ProductForm validation into custom hook
build(deps): bump better-sqlite3 to 9.6.0
docs: document conventional commit scopes in CONTRIBUTING.md
```

## PR Titles

PR titles must follow `<type>(<scope>): <summary>` — they become the squash-merge commit message.
