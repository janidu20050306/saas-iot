# 🎓 TRAINING MODULE: DOCKER INFRASTRUCTURE HARDENING

**Target Audience:** Software Developers / DevOps Engineers  
**Subject:** Securing the EnergyPulse SaaS IoT Stack

---

## 🏗️ 1. ARCHITECTURE OVERVIEW

### The "Security Gap"

Many developers build Docker stacks for development first. The problem arises when these "Dev Habits" make it into Production.

```text
[ VULNERABLE SETUP ]                [ HARDENED SETUP ]
-------------------                 ------------------
[*] Plaintext Secrets ------------> [X] Environment Variables (.env)
[*] Exposed Ports (0.0.0.0) ------> [X] Localhost Bindings / Internal Networks
[*] No Resource Limits -----------> [X] CPU & RAM Quotas
[*] 'latest' Tags ----------------> [X] Pinned Versions (SemVer)
[*] No Health Monitoring ---------> [X] Docker Healthchecks
```

---

## 🔐 MODULE 1: SECRETS & CREDENTIALS MANAGEMENT

### 1. What is it?

Storing passwords, API keys, or database credentials directly inside the `docker-compose.yml` file.

### 2. Why does it matter? (Attack Scenario)

**Scenario:** A developer accidentally pushes the code to a Public GitHub repo or a company-wide internal GitLab.
**Impact:** Automated "secret scanners" find the password in 60 seconds. Hackers login to your Postgres DB, steal IoT sensor data, and delete the production tables for ransom.

### 3. How to fix it?

**Before:**

```yaml
environment:
  - POSTGRES_PASSWORD=ep_secure_pass # ❌ BAD: Plaintext
```

**After:**

1. Create a `.env` file (and add it to `.gitignore`!).
2. Reference the variable in YAML:

```yaml
environment:
  - POSTGRES_PASSWORD=${POSTGRES_PASSWORD} # ✅ GOOD: Reference only
```

### 4. How to prevent it?

- Use a `.env.example` file to show what variables are needed without including the values.
- Integrate secret scanning tools (like `trufflehog` or `gitleaks`) into your CI/CD.

### 5. How to test it?

- Run `cat docker-compose.yml | grep password`. You should see generic variables, not the actual secret.

---

## 🌐 MODULE 2: NETWORK EXPOSURE & ISOLATION

### 1. What is it?

Exposing internal services (like Redis or Postgres) to the public internet using `0.0.0.0:5432`.

### 2. Why does it matter? (Attack Scenario)

**Scenario:** Redis is running without a password (common in dev).
**Impact:** A hacker scans the internet for port 6379, finds your server, and runs `FLUSHALL`. All your cached energy telemetry is gone instantly.

### 3. How to fix it?

**Before:**

```yaml
ports:
  - "5432:5432" # ❌ BAD: Exposed to whole world
```

**After:**

```yaml
ports:
  - "127.0.0.1:5432:5432" # ✅ GOOD: Localhost Only
# OR remove ports entirely if only other containers need to see it
```

### 4. How to prevent it?

- Use **Docker Networks**. Assign DBs to a "backend" network with no external gateway.

### 5. How to test it?

- From your local laptop (not the server), try: `telnet <server-ip> 5432`. It should say **Connection Refused**.

---

## ⚡ MODULE 3: RESOURCE QUOTAS (CPU & RAM)

### 1. What is it?

Allowing a container to use as much memory or CPU as it wants from the host.

### 2. Why does it matter? (Real-World Impact)

**Scenario:** Your IoT simulator starts sending 10x more data than expected. The Grafana dashboard tries to render a massive graph.
**Impact:** Grafana consumes all 8GB of server RAM. The Linux kernel kills the `postgres` process to save itself. Your entire SaaS goes offline.

### 3. How to fix it?

Add the `deploy` block:

```yaml
deploy:
  resources:
    limits:
      cpus: "0.5" # ✅ Limit to half a core
      memory: 512M # ✅ Limit to 512MB RAM
```

### 4. How to prevent it?

- Always set limits that are 20% higher than your "peak" dev usage.

---

## 📋 BEST PRACTICE CHECKLIST

- [ ] No plaintext passwords in YAML.
- [ ] `.env` is in `.gitignore`.
- [ ] Internal ports bound to `127.0.0.1` or hidden.
- [ ] CPU and Memory limits defined.
- [ ] Specific image versions pinned (e.g., `redis:7.2` NOT `redis:latest`).
- [ ] Health checks configured.
- [ ] Logging max-size configured.
- [ ] **Cap Drop (ALL)** implemented to minimize kernel syscall access.

---

## ❓ Q&A SECTION

**Q: If I remove my database port mapping, how do I see my data?**
**A:** Use an **SSH Tunnel**. Securely connect to your server via SSH and bridge the port locally. This keeps the data off the public internet.

**Q: Are resource limits required in Development?**
**A:** Yes! They help you catch "memory leaks" early. If your app crashes at 512MB in Dev, it would have crashed your server in Production.

**Q: Why is 'latest' bad?**
**A:** If you restart your stack and the image creator pushed a breaking change to 'latest', your app will break. Pinned versions ensure "Deterministic" builds.
