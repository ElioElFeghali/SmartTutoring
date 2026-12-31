# LAU Tutoring

Database systems project: MySQL database, Spring Boot backend and a plain HTML/CSS/JavaScript frontend.

## 1. Database
Run the scripts in MySQL Workbench, in this order:
1. `Sql/ddl.sql` (creates the database and tables)
2. `Sql/dml.sql` (sample data)
3. `Sql/sql-joins.sql` (views)
4. `Sql/dml-test.sql` (optional, test queries)

## 2. Backend
The backend connects to MySQL on port 3307.
1. In the `backend` folder, create a file named `.env` containing:
   `DB_PASSWORD=your_mysql_password`
2. In PowerShell, inside the `backend` folder, run:
   `.\mvnw.cmd spring-boot:run`
3. Wait until it says "Started", then leave it running. The backend runs on http://localhost:8081.

## 3. Frontend
No installation is needed. Open `frontend/index.html` in the browser and sign in with a role and an ID:
- Student: 2024001 to 2024004
- Tutor: 101 to 105
- Coordinator: 10 to 13

Admin panel: open `frontend/admin.html` directly. The admin code is `admin123`.

## Notes
- Every session costs $30; a coupon (WELCOME10, MIDTERM20) gives a discount.
- Payment methods: Cash, Card, or Whish with a transaction reference (demo only, no real money is transferred).
- Session files are stored in `backend/src/main/resources/static/files/`. The tutor page saves only the file's name and link, so put the file in that folder too.