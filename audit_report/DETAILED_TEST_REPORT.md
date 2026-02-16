# DETAILED INFRASTRUCTURE AUDIT REPORT

## 🔴 CRITICAL ISSUES (Must Fix Immediately)

### 1. Hardcoded Plaintext Secrets

- **Current State:** `POSTGRES_PASSWORD` and `GF_SECURITY_ADMIN_PASSWORD` are defined directly in `docker-compose.yml`.
- **Risk:** Credentials are leaked in version control (Git). Anyone with repository access can compromise the production database and dashboard.
- **Attack Scenario:** A developer's laptop is stolen or a Github token is leaked. The attacker reads the compose file, connects to the exposed DB port, and exfiltrates all IoT telemetry and user data.
- **Fix:** Use environment variables and a `.env` file (excluded from Git).

### 2. Unauthorized Public Access to Database/Cache

- **Current State:** Ports `5432` and `6379` are bound to `0.0.0.0`.
- **Risk:** The database and Redis cache are reachable from the public internet if not behind a thick firewall. Redis is currently running without a password.
- **Attack Scenario:** A botnet scans for open port 6379. It finds the Redis instance and uses the `FLUSHALL` command to delete all cached session data, or uses it for remote code execution (RCE) vulnerabilities.
- **Fix:** Remove port mappings for internal services. Use Docker networks for inter-service communication.

### 3. Lack of Resource Constraints

- **Current State:** No `cpus` or `memory` limits defined.
- **Risk:** A memory leak in one container (e.g., Grafana) can consume all host RAM, triggering the Linux OOM Killer to kill critical system processes or the Database.
- **Attack Scenario:** A user generates a complex dashboard query that causes Grafana to spike in RAM. The host crashes, taking down the entire SaaS platform.
- **Fix:** Implement `deploy.resources.limits`.

---

## 🟠 MEDIUM ISSUES (Should Fix Soon)

### 4. Use of `latest` Image Tags

- **Current State:** Images use `:latest` (Prometheus, Grafana, TimescaleDB-pg15).
- **Risk:** Non-deterministic deployments. A new version push to Docker Hub could break your configuration during a routine restart or scaling event.
- **Fix:** Pin specific versions (e.g., `grafana/grafana:10.2.3`).

### 5. Missing Health Checks

- **Current State:** Only TimescaleDB has a health check. Redis, Prometheus, and Grafana lack them.
- **Risk:** Docker doesn't know if the application inside the container is actually responding. Restarts won't be triggered if the service hangs.
- **Fix:** Add `healthcheck` blocks to all services.

### 6. Unbounded Log Growth

- **Current State:** Default logging driver used.
- **Risk:** Over time, container logs will fill up the host disk, leading to total system failure.
- **Fix:** Configure `max-size` and `max-file` in the `logging` block.

---

## 🟡 LOW ISSUES (Nice to Have)

### 7. Lack of Service Dependencies

- **Current State:** No `depends_on` defined.
- **Risk:** Grafana might start and try to connect to the DB before the DB is ready, leading to initial connection errors (though usually handled by application retries).
- **Fix:** Add `depends_on` with `condition: service_healthy`.

### 8. Single Network Default

- **Current State:** All services on the default bridge.
- **Risk:** Minimal isolation.
- **Fix:** Create a `frontend` and `backend` network to isolate the Database from public-facing dashboard services.
