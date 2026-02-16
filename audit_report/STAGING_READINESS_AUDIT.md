# STAGING READY AUDIT: ENERGYPULSE INFRASTRUCTURE

This report assesses the readiness of moving the current Docker infrastructure from Development into a Staging environment.

---

## 🏛️ 1. WHAT MUST BE PRODUCTION-LIKE?

Staging must be a "functional twin" of Production. The following elements are mandatory:

- **Network Isolation**: The use of `internal: true` for the `backend-nw` must be strictly enforced. Services like the Database and Redis must **never** be accessible via an external IP.
- **Resource Constraints**: `deploy.resources.limits` must be active. This is where we verify that the application doesn't OOM (Out-of-Memory) under load.
- **Healthchecks**: The `healthcheck` configurations must match production to ensure the load balancer (or Docker Swarm/K8s) knows when to route traffic.
- **Logging Policy**: The `json-file` rotation policy must be active to prevent staging disk exhaustion.
- **Pinned Images**: No `:latest` tags. Use absolute versions (e.g., `:2.11.0-pg15`).

---

## 🔓 2. ACCEPTABLE STAGING DIFFERENCES

To optimize costs and developer velocity, several differences are permitted:

- **Instance Sizing**: Staging may run on smaller VMs (e.g., 2 vCPUs vs 8 vCPUs), provided the _ratio_ of resources allocated to containers remains proportional.
- **Data Volume**: Using a subset of production data (Anonymized) or a high-fidelity synthetic dataset (e.g., 100 devices instead of 10,000).
- **Access Control**: Staging should be behind a VPN or IP-allowlist. Prod might be public-facing.
- **Monitoring Granularity**: Prometheus scrape interval can be 30s instead of 10s to reduce storage costs.

---

## 🧪 3. REQUIRED PRE-PROD TESTING

The following tests **must** be performed in staging before any production rollout:

1.  **Recovery Stress Test**: Manually run `docker stop energypulse-db` and verify that the `grafana` service's `depends_on` logic and healthchecks recover the stack automatically within < 60 seconds.
2.  **Migration Verification**: Run `npx prisma migrate deploy` in staging against a copy of prod-like data to ensure no data loss occurs.
3.  **Resource Pressure Test**: Use a tool like `stress-ng` inside a container to hit the 1GB memory limit and verify that only the offender is killed, not the host.
4.  **Network Audit**: Run an `nmap` scan from a container in `frontend-nw` and verify it **cannot** reach the `timescaledb` port unless explicitly permitted.

---

## 🛡️ STAGING HARDENING GUIDE (PHASE 3)

### Step 1: Remove Local Port Bindings

In staging/prod, you should not expose ports even to `127.0.0.1`. Traffic should enter exclusively through a Reverse Proxy (Nginx/Traefik).

**Action:** Change `127.0.0.1:5432:5432` to just `5432` or remove the `ports` block entirely for internal services.

### Step 2: Read-Only Filesystems

Harden containers by preventing any writes to the root filesystem.

```yaml
services:
  redis:
    read_only: true
    tmpfs:
      - /tmp
      - /var/run
```

### Step 3: Secret Store Integration

Instead of `.env` files, use **Docker Secrets** or a cloud-native provider (AWS Secrets Manager / Vault).

```yaml
secrets:
  db_password:
    external: true
```

### Step 4: Security Options

Enable `no-new-privileges` to prevent privilege escalation attacks.

```yaml
security_opt:
  - no-new-privileges:true
```

---

## 🎓 STAGING CHECKLIST

- [ ] Are all port mappings to `127.0.0.1` removed or firewalled?
- [ ] Is data anonymization verified for the staging DB?
- [ ] Is the backup/restore procedure tested in Staging this month?
- [ ] Does the staging `.env` contain NO production credentials?
