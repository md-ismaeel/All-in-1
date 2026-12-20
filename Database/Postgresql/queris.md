# Essential PostgreSQL Queries Reference Guide

## 1. Database Operations

### Create Database

```sql
CREATE DATABASE database_name;
```

### Drop Database

```sql
DROP DATABASE database_name;
```

### List All Databases

```sql
\l
-- or
SELECT datname FROM pg_database;
```

### Connect to Database

```sql
\c database_name
```

## 2. Table Operations

### Create Table

```sql
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    age INTEGER,
    department VARCHAR(50),
    salary DECIMAL(10,2),
    hire_date DATE DEFAULT CURRENT_DATE,
    is_active BOOLEAN DEFAULT TRUE
);
```

### Drop Table

```sql
DROP TABLE table_name;
```

### List All Tables

```sql
\dt
-- or
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public';
```

### Describe Table Structure

```sql
\d table_name
-- or
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'your_table';
```

### Alter Table

```sql
-- Add column
ALTER TABLE employees ADD COLUMN phone VARCHAR(20);

-- Drop column
ALTER TABLE employees DROP COLUMN phone;

-- Modify column
ALTER TABLE employees ALTER COLUMN name TYPE VARCHAR(150);

-- Add constraint
ALTER TABLE employees ADD CONSTRAINT check_age CHECK (age >= 18);
```

## 3. Data Manipulation (CRUD Operations)

### Insert Data

```sql
-- Single row
INSERT INTO employees (name, email, age, department, salary)
VALUES ('John Doe', 'john@email.com', 30, 'IT', 75000);

-- Multiple rows
INSERT INTO employees (name, email, age, department, salary) VALUES
('Jane Smith', 'jane@email.com', 28, 'HR', 65000),
('Bob Johnson', 'bob@email.com', 35, 'Finance', 80000);

-- Insert with SELECT
INSERT INTO employees_backup
SELECT * FROM employees WHERE department = 'IT';
```

### Select Data

```sql
-- Basic select
SELECT * FROM employees;

-- Select specific columns
SELECT name, email, salary FROM employees;

-- With conditions
SELECT * FROM employees WHERE age > 30;

-- With multiple conditions
SELECT * FROM employees
WHERE age > 25 AND department = 'IT' AND salary > 70000;

-- Pattern matching
SELECT * FROM employees WHERE name LIKE 'John%';
SELECT * FROM employees WHERE email ILIKE '%gmail%';

-- Range queries
SELECT * FROM employees WHERE age BETWEEN 25 AND 40;
SELECT * FROM employees WHERE department IN ('IT', 'HR', 'Finance');

-- NULL checks
SELECT * FROM employees WHERE phone IS NULL;
SELECT * FROM employees WHERE phone IS NOT NULL;
```

### Update Data

```sql
-- Update single record
UPDATE employees
SET salary = 85000
WHERE id = 1;

-- Update multiple records
UPDATE employees
SET is_active = FALSE
WHERE hire_date < '2020-01-01';

-- Update with calculations
UPDATE employees
SET salary = salary * 1.1
WHERE department = 'IT';
```

### Delete Data

```sql
-- Delete specific records
DELETE FROM employees WHERE is_active = FALSE;

-- Delete all records (use with caution)
DELETE FROM employees;

-- Delete with subquery
DELETE FROM employees
WHERE id IN (SELECT id FROM employees WHERE age > 65);
```

## 4. Sorting and Limiting

### Order By

```sql
-- Ascending order
SELECT * FROM employees ORDER BY salary ASC;

-- Descending order
SELECT * FROM employees ORDER BY salary DESC;

-- Multiple columns
SELECT * FROM employees ORDER BY department ASC, salary DESC;
```

### Limit and Offset

```sql
-- Get top 10 highest paid employees
SELECT * FROM employees ORDER BY salary DESC LIMIT 10;

-- Pagination (skip first 20, get next 10)
SELECT * FROM employees ORDER BY id LIMIT 10 OFFSET 20;
```

## 5. Aggregate Functions

### Basic Aggregates

```sql
-- Count records
SELECT COUNT(*) FROM employees;
SELECT COUNT(phone) FROM employees; -- Excludes NULLs

-- Sum, Average, Min, Max
SELECT
    SUM(salary) as total_salary,
    AVG(salary) as average_salary,
    MIN(salary) as min_salary,
    MAX(salary) as max_salary
FROM employees;
```

### Group By

```sql
-- Group by department
SELECT
    department,
    COUNT(*) as employee_count,
    AVG(salary) as avg_salary
FROM employees
GROUP BY department;

-- Group by multiple columns
SELECT
    department,
    EXTRACT(YEAR FROM hire_date) as hire_year,
    COUNT(*) as count
FROM employees
GROUP BY department, EXTRACT(YEAR FROM hire_date);
```

### Having Clause

```sql
-- Filter groups
SELECT
    department,
    COUNT(*) as employee_count,
    AVG(salary) as avg_salary
FROM employees
GROUP BY department
HAVING COUNT(*) > 5 AND AVG(salary) > 70000;
```

## 6. Joins

### Inner Join

```sql
SELECT e.name, e.salary, d.department_name
FROM employees e
INNER JOIN departments d ON e.department_id = d.id;
```

### Left Join

```sql
SELECT e.name, e.salary, d.department_name
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id;
```

### Right Join

```sql
SELECT e.name, e.salary, d.department_name
FROM employees e
RIGHT JOIN departments d ON e.department_id = d.id;
```

### Full Outer Join

```sql
SELECT e.name, e.salary, d.department_name
FROM employees e
FULL OUTER JOIN departments d ON e.department_id = d.id;
```

### Self Join

```sql
SELECT
    e1.name as employee,
    e2.name as manager
FROM employees e1
LEFT JOIN employees e2 ON e1.manager_id = e2.id;
```

## 7. Subqueries

### Scalar Subquery

```sql
SELECT name, salary,
    (SELECT AVG(salary) FROM employees) as avg_salary
FROM employees;
```

### IN Subquery

```sql
SELECT * FROM employees
WHERE department_id IN (
    SELECT id FROM departments
    WHERE budget > 100000
);
```

### EXISTS Subquery

```sql
SELECT * FROM employees e
WHERE EXISTS (
    SELECT 1 FROM projects p
    WHERE p.employee_id = e.id
);
```

### Correlated Subquery

```sql
SELECT name, salary, department
FROM employees e1
WHERE salary > (
    SELECT AVG(salary)
    FROM employees e2
    WHERE e2.department = e1.department
);
```

## 8. Window Functions

### Row Number

```sql
SELECT
    name,
    salary,
    ROW_NUMBER() OVER (ORDER BY salary DESC) as rank
FROM employees;
```

### Rank and Dense Rank

```sql
SELECT
    name,
    salary,
    RANK() OVER (ORDER BY salary DESC) as rank,
    DENSE_RANK() OVER (ORDER BY salary DESC) as dense_rank
FROM employees;
```

### Partition By

```sql
SELECT
    name,
    department,
    salary,
    ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC) as dept_rank
FROM employees;
```

### Running Totals

```sql
SELECT
    name,
    salary,
    SUM(salary) OVER (ORDER BY hire_date) as running_total
FROM employees;
```

## 9. Common Table Expressions (CTEs)

### Basic CTE

```sql
WITH high_earners AS (
    SELECT * FROM employees WHERE salary > 80000
)
SELECT department, COUNT(*)
FROM high_earners
GROUP BY department;
```

### Recursive CTE

```sql
WITH RECURSIVE employee_hierarchy AS (
    -- Base case: top-level managers
    SELECT id, name, manager_id, 1 as level
    FROM employees
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive case
    SELECT e.id, e.name, e.manager_id, eh.level + 1
    FROM employees e
    JOIN employee_hierarchy eh ON e.manager_id = eh.id
)
SELECT * FROM employee_hierarchy;
```

## 10. Date and Time Functions

### Current Date/Time

```sql
SELECT
    CURRENT_DATE,
    CURRENT_TIME,
    CURRENT_TIMESTAMP,
    NOW();
```

### Date Arithmetic

```sql
-- Add/subtract intervals
SELECT
    hire_date,
    hire_date + INTERVAL '1 year' as anniversary,
    hire_date - INTERVAL '30 days' as before_hire
FROM employees;
```

### Extract Date Parts

```sql
SELECT
    hire_date,
    EXTRACT(YEAR FROM hire_date) as year,
    EXTRACT(MONTH FROM hire_date) as month,
    EXTRACT(DAY FROM hire_date) as day,
    EXTRACT(DOW FROM hire_date) as day_of_week
FROM employees;
```

### Age Calculation

```sql
SELECT
    name,
    hire_date,
    AGE(CURRENT_DATE, hire_date) as tenure,
    DATE_PART('year', AGE(CURRENT_DATE, hire_date)) as years_employed
FROM employees;
```

## 11. String Functions

### Common String Operations

```sql
SELECT
    name,
    LENGTH(name) as name_length,
    UPPER(name) as uppercase,
    LOWER(name) as lowercase,
    INITCAP(name) as title_case,
    SUBSTRING(name, 1, 3) as first_three_chars,
    POSITION('john' IN LOWER(name)) as position
FROM employees;
```

### String Concatenation

```sql
SELECT
    CONCAT(name, ' - ', department) as name_dept,
    name || ' (' || email || ')' as name_email
FROM employees;
```

## 12. Conditional Logic

### CASE Statements

```sql
SELECT
    name,
    salary,
    CASE
        WHEN salary > 90000 THEN 'High'
        WHEN salary > 70000 THEN 'Medium'
        ELSE 'Low'
    END as salary_grade
FROM employees;
```

### COALESCE (Handle NULLs)

```sql
SELECT
    name,
    COALESCE(phone, 'No phone') as contact_phone,
    COALESCE(email, 'No email') as contact_email
FROM employees;
```

## 13. Index Operations

### Create Index

```sql
-- Single column index
CREATE INDEX idx_employee_email ON employees(email);

-- Composite index
CREATE INDEX idx_employee_dept_salary ON employees(department, salary);

-- Unique index
CREATE UNIQUE INDEX idx_employee_email_unique ON employees(email);

-- Partial index
CREATE INDEX idx_active_employees ON employees(department)
WHERE is_active = TRUE;
```

### Drop Index

```sql
DROP INDEX idx_employee_email;
```

### List Indexes

```sql
SELECT indexname, indexdef
FROM pg_indexes
WHERE tablename = 'employees';
```

## 14. Views

### Create View

```sql
CREATE VIEW active_employees AS
SELECT id, name, email, department, salary
FROM employees
WHERE is_active = TRUE;
```

### Materialized View

```sql
CREATE MATERIALIZED VIEW department_stats AS
SELECT
    department,
    COUNT(*) as employee_count,
    AVG(salary) as avg_salary,
    SUM(salary) as total_salary
FROM employees
GROUP BY department;

-- Refresh materialized view
REFRESH MATERIALIZED VIEW department_stats;
```

## 15. Transactions

### Basic Transaction

```sql
BEGIN;
    UPDATE employees SET salary = salary * 1.1 WHERE department = 'IT';
    INSERT INTO salary_history (employee_id, old_salary, new_salary, change_date)
    SELECT id, salary/1.1, salary, CURRENT_DATE FROM employees WHERE department = 'IT';
COMMIT;
```

### Rollback Transaction

```sql
BEGIN;
    DELETE FROM employees WHERE department = 'IT';
    -- Oops, let's undo this
ROLLBACK;
```

### Savepoints

```sql
BEGIN;
    UPDATE employees SET salary = salary * 1.1 WHERE department = 'IT';
    SAVEPOINT after_it_raise;

    UPDATE employees SET salary = salary * 1.05 WHERE department = 'HR';
    -- Something went wrong with HR update
    ROLLBACK TO SAVEPOINT after_it_raise;

COMMIT;
```

## 16. Performance and Monitoring

### Explain Query Plan

```sql
EXPLAIN SELECT * FROM employees WHERE department = 'IT';
EXPLAIN ANALYZE SELECT * FROM employees WHERE department = 'IT';
```

### Database Size

```sql
SELECT
    pg_database.datname,
    pg_size_pretty(pg_database_size(pg_database.datname)) AS size
FROM pg_database;
```

### Table Sizes

```sql
SELECT
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

### Active Connections

```sql
SELECT
    datname,
    usename,
    client_addr,
    state,
    query_start,
    query
FROM pg_stat_activity
WHERE state = 'active';
```

## 17. Backup and Restore (Command Line)

### Backup Database

```bash
# Full database backup
pg_dump -h localhost -U username -d database_name > backup.sql

# Compressed backup
pg_dump -h localhost -U username -d database_name | gzip > backup.sql.gz

# Custom format (recommended)
pg_dump -h localhost -U username -Fc database_name > backup.dump
```

### Restore Database

```bash
# From SQL file
psql -h localhost -U username -d database_name < backup.sql

# From custom format
pg_restore -h localhost -U username -d database_name backup.dump
```

## 18. User and Permission Management

### Create User

```sql
CREATE USER new_user WITH PASSWORD 'secure_password';
```

### Grant Permissions

```sql
-- Grant database access
GRANT CONNECT ON DATABASE database_name TO new_user;

-- Grant schema access
GRANT USAGE ON SCHEMA public TO new_user;

-- Grant table permissions
GRANT SELECT, INSERT, UPDATE, DELETE ON employees TO new_user;

-- Grant all permissions on a table
GRANT ALL PRIVILEGES ON employees TO new_user;
```

### Revoke Permissions

```sql
REVOKE INSERT, UPDATE, DELETE ON employees FROM new_user;
```

## 19. JSON Operations (PostgreSQL Specific)

### JSON Queries

```sql
-- Assuming a table with JSON column
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    attributes JSONB
);

-- Query JSON data
SELECT name, attributes->'color' as color
FROM products
WHERE attributes->>'category' = 'electronics';

-- JSON array operations
SELECT name
FROM products
WHERE attributes->'tags' ? 'popular';
```

## 20. Common Utility Queries

### Find Duplicate Records

```sql
SELECT email, COUNT(*)
FROM employees
GROUP BY email
HAVING COUNT(*) > 1;
```

### Generate Series

```sql
-- Generate date series
SELECT generate_series(
    '2024-01-01'::date,
    '2024-12-31'::date,
    '1 day'::interval
) AS date;

-- Generate number series
SELECT generate_series(1, 100) AS number;
```

### Random Sampling

```sql
-- Get random 10% of records
SELECT * FROM employees TABLESAMPLE BERNOULLI(10);

-- Get exactly 5 random records
SELECT * FROM employees ORDER BY RANDOM() LIMIT 5;
```

This reference guide covers the most important and frequently used PostgreSQL queries. Keep it handy for quick reference during development and database administration tasks.
