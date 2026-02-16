# OPERATIONAL RUNBOOK: INFRASTRUCTURE MANAGEMENT

This runbook provides standard operating procedures (SOPs) for the EnergyPulse IoT infrastructure.

## 1. MONITORING & ALERTING

### 1.1 Prometheus Metrics

Access Prometheus at `http://<host-ip>:9090` (restricted to VPN/Admin IP).

- **Core Metric to Watch:** `pg_up` (Database Status)
- **Core Metric to Watch:** `container_memory_usage_bytes` (Resource Pressure)

### 1.2 Grafana Dashboards

Access Grafana at `http://<host-ip>:3001`.

- **System Health:** CPU/RAM/Disk usage per container.
- **IoT Throughput:** Rate of new entries in the `readings` hypertable.

---

## 2. LOGGING & TROUBLESHOOTING

### 2.1 Viewing Logs

To view logs for a specific service:

```bash
docker-compose logs -f timescaledb
```

### 2.2 Investigating Resource Pressure

If a service is sluggish:

```bash
docker stats # Monitor real-time CPU/MEM against enforced limits
```

### 2.3 Log Management

The infrastructure is configured with log rotation (10MB per file, 3 files max). If manual log clearing is required:

```bash
# WARNING: This deletes current logs for a container
cat /dev/null > $(docker inspect --format='{{.LogPath}}' <container_name>)
```

---

## 3. UPDATES & PATCHING

### 3.1 Applying Infrastructure Changes

1. Update `docker-compose.yml` or `docker-compose.hardened.yml`.
2. Run `docker-compose up -d --build`.
3. Verify service health: `docker-compose ps`.

### 3.2 Image Updates

To pull the latest patched versions of pinned images:

1. Update version tags in `docker-compose.yml`.
2. `docker-compose pull`.
3. `docker-compose up -d`.

---

## 4. INCIDENT RESPONSE (CRITICAL)

| Alert              | Action                                                                                     |
| :----------------- | :----------------------------------------------------------------------------------------- |
| **DB Unreachable** | Check `docker-compose ps`. If 'Extied', check logs. If volume issue, see DR Plan.          |
| **Out of Memory**  | Increase memory limits in `docker-compose.yml` if necessary, or optimize application code. |
| **Redis Flush**    | Check for unauthorized external access. Re-lock firewall and change Redis config.          |
