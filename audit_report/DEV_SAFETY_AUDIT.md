# 🛠️ DEVELOPMENT SAFETY AUDIT: ENERGYPULSE STACK

This audit focuses on developer productivity, local stability, and preventing "Dev-to-Prod" security leakage.

---

## ⚠️ 1. WHAT COULD BREAK THE DEV ENVIRONMENT?

| Risk Factor                 | Impact                                                                                                   | Mitigation Status                                                          |
| :-------------------------- | :------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------- |
| **Port Conflicts**          | If a dev already has PostgreSQL or Redis running locally, the stack will fail to start.                  | ⚠️ **MEDIUM**: Currently uses default ports (5432, 6379).                  |
| **Resource Starvation**     | Developers often run IDEs, Slacks, and Chromium. Strict resource limits might kill containers too early. | ✅ **GUARDED**: Resource limits added, but set conservatively (512MB-1GB). |
| **Aggressive Healthchecks** | On slower hardware, containers might be marked "unhealthy" and restarted before they finish booting.     | ✅ **GUARDED**: Thresholds set to 5 retries with 10s intervals.            |
| **Image Drift**             | Using `:latest` means one developer might have a different version of TimescaleDB than another.          | ✅ **GUARDED**: Images are now pinned to specific semver tags.             |

---

## 🔓 2. WHAT IS ACCEPTABLE FOR DEV (BUT NOT PROD)?

- **Local Port Bindings**: Mapping `127.0.0.1:5432:5432` is acceptable in dev so developers can use GUI tools like DBeaver or pgAdmin.
- **Default "Admin" Passwords**: Using `admin/admin` for Grafana is acceptable for speed, _provided it's not the same password used in staging/prod_.
- **Hot-Reload Volume Mounts**: Mounting local source code into containers (for the backend/frontend) is a dev-only pattern that accelerates coding.
- **Lower Log Levels**: Running with `LOG_LEVEL=debug` to see full tracebacks.

---

## 🔒 3. WHAT MUST ALWAYS BE SECURE (NO EXCEPTIONS)?

1.  **Secret Exposure**: Even in dev, credentials must live in `.env` and be ignored by Git. A leaked dev DB password can give clues to prod patterns or be used if the same password is reused.
2.  **Bind Address**: Never bind to `0.0.0.0` in dev. Doing so allows anyone on your office or coffee shop Wi-Fi to scan and access your local database.
3.  **Initialization Scripts**: Your `init-db.sql` should never contain real customer PII (Personally Identifiable Information) for testing; use synthetic data only.

---

## 🚀 DEV-SPECIFIC RECOMMENDATIONS

### A. Use Docker Compose Profiles

Allow developers to start only what they need.

```yaml
# Example logic for the future
services:
  timescaledb:
    profiles: ["infra", "full"]
  backend:
    profiles: ["app", "full"]
```

_Allows `docker-compose --profile infra up` to just start the database._

### B. Add a 'Clean' Command

Developers often get "stuck" with old database state.
**Recommendation:** Add a `scripts/clean-dev.sh` command.

```bash
docker-compose down -v  # Removes containers AND volumes
docker-compose up -d    # Restarts with fresh schema
```

### C. Hostname Mapping

To ensure the backend can always find the DB regardless of the network setup, use a consistent internal naming convention (already implemented as service names like `timescaledb`).

### D. IDE Integration

Ensure developers have the [Docker extension](https://marketplace.visualstudio.com/items?itemName=ms-azuretools.vscode-docker) installed in VS Code to see container health logs instantly.

---

## 🎓 DEV SAFETY CHECKLIST

- [ ] Is `127.0.0.1` used for all host port mappings?
- [ ] Are all necessary variables in `.env`?
- [ ] Is there enough RAM on the machine for the limits defined?
- [ ] Do I know how to view logs for a failing container? (`docker-compose logs -f`)
