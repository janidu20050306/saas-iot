# DISASTER RECOVERY & BACKUP PLAN (DRP)

## 1. OBJECTIVES

- **RTO (Recovery Time Objective):** < 4 Hours
- **RPO (Recovery Point Objective):** < 24 Hours (Daily Backups)

## 2. BACKUP STRATEGY (TimescaleDB)

### 2.1 Automated Snapshots

It is recommended to use an external orchestrator or cron job on the host to perform logical backups.

**Command for Daily Dump:**

```bash
docker exec energypulse-db pg_dump -U $POSTGRES_USER $POSTGRES_DB > /backups/energypulse_$(date +%F).sql
```

_Note: Backups must be moved to off-site storage (S3/Azure Blob/GCS) immediately._

### 2.2 Redis Persistence

Redis is configured with `--appendonly yes`, ensuring that data is persisted to the mapped volume `ep-redis-data`. In the event of a container crash, the cache will be restored from this AOF file.

---

## 3. DISASTER SCENARIOS & RESPONSES

### Scenario A: Total Host Fail (Cloud Instance Loss)

1.  Provision a new Linux VM.
2.  Install Docker and Docker Compose.
3.  Clone the repository and copy the `.env` file from the secure secrets manager.
4.  Restore the latest `init-db.sql` and the most recent database backup.
5.  Run `docker-compose up -d`.

### Scenario B: Database Volume Corruption

1.  Stop the stack: `docker-compose down`.
2.  Remove corrupted volume: `docker volume rm ep-db-data`.
3.  Restart stack to recreate volume: `docker-compose up -d timescaledb`.
4.  Wait for health check to pass.
5.  Restore from the latest SQL dump:
    ```bash
    cat backup.sql | docker exec -i energypulse-db psql -U $POSTGRES_USER $POSTGRES_DB
    ```

---

## 4. RECOVERY VERIFICATION (DR TEST)

Every 90 days, the engineering team must perform a test restoration on a staging environment to ensure backup integrity.

1.  Pull a random backup from off-site storage.
2.  Deploy to a clean Docker environment.
3.  Verify table counts (e.g., `SELECT count(*) FROM readings;`).
4.  Document any issues found during the restoration.
