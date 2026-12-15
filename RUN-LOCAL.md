# Local cinema

From this workspace in PowerShell run `.\Start-CinemaBackend.ps1`. It starts the project-local PostgreSQL 17 server if needed and runs the Spring Boot JAR on port 8080. In another terminal run `npm.cmd --prefix frontend run dev` and open http://localhost:5173.

The local profile uses movie_booking_db on 127.0.0.1 port 5432 as cinema. Keep the ignored imported directory private. It contains the live database in pgdata, PostgreSQL binaries in pg, administrator password in pgadmin.key and application credentials in cinema.properties. Deleting this directory loses the database. PostgreSQL persists after stopping Java. To stop PostgreSQL after stopping the app run

```powershell
.\imported\pg\bin\pg_ctl.exe -D .\imported\pgdata -m fast -w stop
```

To rebuild with Java 21 or newer, stop the backend and run

```powershell
.\imported\apache-maven-3.9.11\bin\mvn.cmd -f backend/pom.xml package
```

Tests use H2. A fresh empty local database gets sample listings on first startup. Reservations lock seats until cancellation or payment. The UI does not process payments.
