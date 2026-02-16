# backup-db.ps1 - Automated Database Snapshot for Production
# This script should be scheduled via Windows Task Scheduler or as a cron job.

# 1. Load Environment Variables
if (Test-Path ".env") {
    Get-Content ".env" | ForEach-Object {
        $name, $value = $_.split('=')
        Set-Variable -Name $name -Value $value -Scope Local
    }
}

$BACKUP_PATH = "./backups"
if (!(Test-Path $BACKUP_PATH)) { New-Item -ItemType Directory -Path $BACKUP_PATH }

$TIMESTAMP = Get-Date -Format "yyyy-MM-dd_HHmm"
$FILENAME = "energypulse_db_$TIMESTAMP.sql"

Write-Host "📦 Starting Database Backup..." -ForegroundColor Cyan

# 2. Execute pg_dump inside the container
docker exec energypulse-db pg_dump -U $POSTGRES_USER $POSTGRES_DB > "$BACKUP_PATH/$FILENAME"

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Backup completed: $BACKUP_PATH/$FILENAME" -ForegroundColor Green
    # 3. TODO: In real production, upload this file to S3/Azure Blob/GCS here.
}
else {
    Write-Host "❌ Backup failed!" -ForegroundColor Red
}

# 4. Optional: Clean up backups older than 7 days
Get-ChildItem $BACKUP_PATH | Where-Object { $_.LastWriteTime -lt (Get-Date).AddDays(-7) } | Remove-Item
