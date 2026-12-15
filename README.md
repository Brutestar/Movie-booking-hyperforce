# HyperForce Cinema

Browse movies, select a show, register, reserve seats and manage pending reservations. The React app uses Spring Boot and PostgreSQL. Checkout does not collect payments.

## Run a fresh clone

Use Java 21 or newer, Maven 3.9, Node.js 24 and a running PostgreSQL server on localhost port 5432. For the original Windows installation see [RUN-LOCAL.md](RUN-LOCAL.md).

In psql as a database administrator, create a dedicated role and database. Choose a unique password when prompted.

```sql
CREATE ROLE cinema LOGIN;
\password cinema
CREATE DATABASE movie_booking_db OWNER cinema;
```

From the repository root create the ignored file `imported/cinema.properties` with the following settings. Replace both placeholders. Generate the JWT secret in PowerShell with `node -e "console.log(require('node:crypto').randomBytes(48).toString('base64'))"`.

```properties
spring.datasource.password=<database password>
jwt.secret=<generated Base64 secret>
```

Build and start the API from the repository root.

```sh
mvn -f backend/pom.xml package
java -jar backend/target/movie-ticket-booking-0.0.1-SNAPSHOT.jar --spring.profiles.active=local
```

The local profile adds sample shows to an empty catalogue. Automated tests use H2. In another terminal run the frontend from the repository root.

```sh
npm --prefix frontend ci
npm --prefix frontend run dev
```

Open [HyperForce Cinema](http://localhost:5173/). Vite forwards requests under `/api` to port 8080.
