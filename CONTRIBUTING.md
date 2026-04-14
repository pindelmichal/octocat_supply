# Contributing to OctoCAT Supply

Thank you for contributing! This document covers commit message conventions for this repository.

---

## Commit Message Guidelines

This project follows [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/).

### Format

```
<type>(<scope>): <short summary>

[optional body]

[optional footer(s)]
```

- **Header** is mandatory; body and footers are optional.
- Use the **imperative mood** in the summary: "add feature" not "added feature".
- Keep the summary under **72 characters**.
- Separate header from body with a blank line.

---

### Types

| Type       | When to use                                                                 |
|------------|-----------------------------------------------------------------------------|
| `feat`     | A new feature visible to users or consumers of the API                     |
| `fix`      | A bug fix                                                                   |
| `docs`     | Documentation-only changes (README, architecture docs, Swagger comments)   |
| `style`    | Formatting, whitespace, missing semicolons — no logic change               |
| `refactor` | Code restructuring with no feature or bug change                           |
| `perf`     | Performance improvements                                                    |
| `test`     | Adding or correcting tests                                                  |
| `build`    | Build system, `package.json`, `Makefile`, Docker, CI changes               |
| `ci`       | CI workflow files (`.github/workflows/`)                                    |
| `chore`    | Maintenance tasks that don't fit above (e.g. dependency bumps)             |
| `revert`   | Reverts a previous commit                                                   |

---

### Scopes

Scopes narrow the area of change. Use one of the following:

| Scope        | Area                                                         |
|--------------|--------------------------------------------------------------|
| `api`        | Express API (`api/src/`)                                     |
| `frontend`   | React + Vite UI (`frontend/src/`)                            |
| `db`         | Database config, migrations, seeds (`api/database/`, `api/src/db/`) |
| `routes`     | API route handlers (`api/src/routes/`)                       |
| `repo`       | Repository layer (`api/src/repositories/`)                   |
| `models`     | Data models / types (`api/src/models/`)                      |
| `components` | React components (`frontend/src/components/`)                |
| `context`    | React context providers (`frontend/src/context/`)            |
| `auth`       | Authentication / authorization logic                         |
| `infra`      | Docker, deployment, infrastructure scripts                   |
| `docs`       | Files under `docs/`                                          |
| `deps`       | Dependency updates only                                      |

Omit the scope when a change spans multiple areas or is truly cross-cutting.

---

### Breaking Changes

Append `!` after the type/scope and add a `BREAKING CHANGE:` footer:

```
feat(api)!: rename supplier status endpoint

BREAKING CHANGE: /suppliers/:id/status is now /suppliers/:id/state.
Update all clients before deploying.
```

---

### Examples

```
feat(routes): add GET /orders/:id/deliveries endpoint

fix(repo): handle null branch address in getBranchById

docs(db): document migration naming convention in sqlite-integration.md

test(repo): add unit tests for suppliersRepo.getByStatus

refactor(components): extract ProductForm validation into custom hook

build(deps): bump better-sqlite3 from 9.4.3 to 9.6.0

ci: add vitest coverage step to pull-request workflow

feat(api)!: require Authorization header on all write endpoints

BREAKING CHANGE: unauthenticated POST/PUT/DELETE requests now return 401.
```

---

### Revert commits

```
revert: feat(routes): add GET /orders/:id/deliveries endpoint

Refs: abc1234
```

---

### Multi-workspace commits

When a single commit touches both `api/` and `frontend/` deliberately, omit the scope and explain both sides in the body:

```
feat: add order cancellation flow

- api: POST /orders/:id/cancel route + repo method
- frontend: CancelOrderButton component wired to new endpoint
```

---

### Pull Requests

PR titles must also follow the same `<type>(<scope>): <summary>` format, as they become the squash-merge commit message.
