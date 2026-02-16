# SECURITY HARDENING & IMPLEMENTATION GUIDE

## VISUAL ARCHITECTURE COMPARISON

### BEFORE (VULNERABLE)

```text
[ USER/INTERNET ]
       |
       |----> [ Port 5432: TimescaleDB ] (Exposed, Plaintext Pass)
       |----> [ Port 6379: Redis       ] (Exposed, No Pass)
       |----> [ Port 3001: Grafana     ] (Exposed)
       |----> [ Port 9090: Prometheus  ] (Exposed)
```

### AFTER (HARDENED)

```text
[ USER/INTERNET ]
       |
   (REVERSE PROXY / FIREWALL)
       |
[  PHASE 1 (DMZ/FRONTEND-NW)  ]
       |
       |----> [ Port 3001: Grafana ] (Secured Admin)
       |
[  PHASE 2 (BACKEND-NW - ISOLATED) ]
       |
       |----> [ Redis ] (Internal Only)
       |----> [ TimescaleDB ] (Internal Only, Secure Pass)
       |----> [ Prometheus ] (Internal Only)
```

This guide provides a step-by-step path to fixing the critical issues identified in the audit. Total time to fix critical issues: **30 minutes**. Total time for complete hardening: **2 hours**.

## PHASE 1: CRITICAL FIXES (30 Minutes)

### Step 1: Secrets Externalization

1. Create a `.env` file from the provided `.env.example`.
2. Generate secure passwords for `POSTGRES_PASSWORD` and `GF_SECURITY_ADMIN_PASSWORD`.
3. Add `.env` to your `.gitignore` immediately.

### Step 2: Port Lockdown

1. Open `docker-compose.yml`.
2. Remove or comment out the `ports:` mapping for `timescaledb` and `redis`. These should only be accessible internally via the Docker network.
3. For `prometheus` and `grafana`, bind to `127.0.0.1` instead of `0.0.0.0` if they are behind a reverse proxy (like Nginx).

### Step 3: Recovery Policies

1. Add `restart: unless-stopped` to every service. This ensures they recover automatically after a crash or host reboot.

---

## PHASE 2: RESILIENCE & OPS (90 Minutes)

### Step 4: Network Isolation

Create two networks:

- `backend-nw`: For DB and Cache (no external access).
- `frontend-nw`: For Dashboard and Monitoring.
  Assign services accordingly.

### Step 5: Resource Quotas

Add the `deploy.resources.limits` block to each service to prevent a single container from crashing the host.

### Step 6: Log Rotation

Add the `logging` block to each service to prevent infinite disk consumption.

### Step 7: Health Monitoring

Add `healthcheck` blocks to all services to enable Docker to detect and recover from service hangs.

---

## CODE COMPARISON: VULNERABLE VS HARDENED

### Example: TimescaleDB Service

| Feature        | Vulnerable (Current)               | Hardened (Recommended)           |
| :------------- | :--------------------------------- | :------------------------------- |
| **Secrets**    | Hardcoded Plaintext                | Environment Variables (`${VAR}`) |
| **Exposure**   | Exposed to Internet (0.0.0.0:5432) | Isolated Network / Loopback only |
| **Recovery**   | None                               | `restart: unless-stopped`        |
| **Resources**  | Unbounded                          | 1 CPU / 1GB RAM Limit            |
| **Versioning** | `:latest`                          | `:2.11.0-pg15`                   |
| **Logging**    | Unbounded                          | 10MB limit with rotation         |

---

## IMPLEMENTATION VERIFICATION

After applying the changes, run:

```bash
docker-compose up -d
docker-compose ps # Check if all services are 'healthy'
docker-compose logs --tail=10 # Verify no startup errors
```
