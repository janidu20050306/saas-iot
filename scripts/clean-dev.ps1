# clean-dev.ps1 - Reset EnergyPulse Development Environment
# WARNING: This will delete all local Database and Redis volumes!

Write-Host "🛑 Stopping all EnergyPulse containers..." -ForegroundColor Red
docker-compose down -v

Write-Host "🧼 Cleaning local volumes..." -ForegroundColor Yellow
# Volumes are already removed by 'down -v'. Resetting explicit local data folders if any.

Write-Host "🚀 Restarting hardened infrastructure..." -ForegroundColor Green
docker-compose up -d

Write-Host "✅ Environment Cleaned and Restarted." -ForegroundColor Green
docker-compose ps
