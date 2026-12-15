$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
if (!(Test-Path imported/cinema.properties)) {
    throw "Missing local credentials in imported/cinema.properties."
}
$cluster = Join-Path $PSScriptRoot 'imported/pgdata'
$pg = Join-Path $PSScriptRoot 'imported/pg/bin/pg_ctl.exe'
$pidFile = Join-Path $cluster 'postmaster.pid'
$running = (Test-Path $pidFile) -and (Get-Process -Id (Get-Content $pidFile -TotalCount 1) -ErrorAction SilentlyContinue).ProcessName -eq 'postgres'
if (!$running) {
    & $pg -D $cluster -l "$PSScriptRoot/imported/pg.log" -w start
    if ($LASTEXITCODE) { throw "Check imported/pg.log for PostgreSQL startup errors." }
}
java -jar backend/target/movie-ticket-booking-0.0.1-SNAPSHOT.jar --spring.profiles.active=local
