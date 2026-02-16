# ⏱️ 30-MINUTE QUICK FIX GUIDE: DOCKER SECURITY

This guide provides a rapid path to securing your EnergyPulse infrastructure. Even if you aren't a Docker expert, following these steps will move your security posture from **High Risk** to **Hardened Ready**.

---

## 🛠️ PHASE 1: PREPARATION & SECRETS (10 Minutes)

### Step 1: Secure Your Credentials

Hardcoded passwords in your YAML files are easily leaked. We will move them to an environment file.

**Action:**

1. Create a file named `.env` in the same folder as your `docker-compose.yml`.
2. Ensure your `.gitignore` file includes `.env`.

**Copy-Paste Command (PowerShell):**

```powershell
# Create the secret file
echo "POSTGRES_PASSWORD=ep_secure_pass" > .env
echo "GF_SECURITY_ADMIN_PASSWORD=admin" >> .env

# Protect it from Git
echo ".env" >> .gitignore
```

---

## 🛠️ PHASE 2: INFRASTRUCTURE HARDENING (15 Minutes)

### Step 2: Lockdown Ports & Add Health Controls

We will update your `docker-compose.yml` to use internal networks and auto-recovery.

**Action:**
Replace your service blocks with the patterns below (or use the provided `docker-compose.hardened.yml`).

#### Key Fix: Ports & Restart

- **What to do:** Remove `ports: - "5432:5432"` from internal services like Databases.
- **What to add:** `restart: unless-stopped`.

#### Key Fix: Resource Limits

Add this block to every service to prevent server crashes:

```yaml
deploy:
  resources:
    limits:
      memory: 512M
      cpus: "0.5"
```

---

## 🛠️ PHASE 3: APPLY & VERIFY (5 Minutes)

### Step 3: Run the Hardened Stack

Apply the changes and ensure everything starts correctly.

**Copy-Paste Command:**

```powershell
# Stop the old, insecure stack
docker-compose down

# Start the new, hardened stack
docker-compose up -d

# Check status
docker-compose ps
```

---

## ✅ VERIFICATION CHECKLIST

Run these checks to confirm your fixes are active:

- [ ] **Secret Check**: Run `cat docker-compose.yml | Select-String "password"`. If you see actual passwords instead of `${VAR}`, you missed a spot.
- [ ] **Connectivity Check**: Try to connect to the database from a tool like DBeaver or pgAdmin using the server IP. It should **fail** (this means the port is successfully hidden).
- [ ] **Resource Check**: Run `docker stats`. You should see `512MiB` or `1GiB` listed under the `MEM LIMIT` column.
- [ ] **Health Check**: Run `docker-compose ps`. Under the `STATUS` column, it should say `(healthy)` next to the service name.

---

## ❓ TROUBLESHOOTING GUIDE

| Issue                          | Cause                              | Fix                                                                                                                                  |
| :----------------------------- | :--------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------- |
| **"Variable not set" error**   | Docker can't find the `.env` file. | Ensure the file is named exactly `.env` (no extension) and is in the same folder as your compose file.                               |
| **Containers keep restarting** | Resource limits are too low.       | Increase the `memory` limit in `docker-compose.yml` from `512M` to `1G`.                                                             |
| **Can't reach the Database**   | You removed the port mapping.      | **This is expected.** Your application code inside the Docker network can still see it. If you need manual access, use a SSH tunnel. |
| **Health: Unhealthy**          | The health check command failed.   | Check logs: `docker-compose logs <service_name>`. Verify the username/DB name in the health check matches your `.env`.               |

---

**Need Help?** Refer to the [Operational Runbook](./OPERATIONAL_RUNBOOK.md) for deeper troubleshooting steps.
