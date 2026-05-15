-- Sample data for Employee Management System
-- Run this file to populate sample employees

USE employee_db;

-- Clear existing data (optional)
-- DELETE FROM employees;

-- Insert sample employees
INSERT INTO employees (name, email, department, position, phone, salary) VALUES
('John Doe', 'john.doe@example.com', 'IT', 'Senior Developer', '+1-234-567-8901', 95000),
('Jane Smith', 'jane.smith@example.com', 'HR', 'HR Manager', '+1-234-567-8902', 75000),
('Robert Johnson', 'robert.johnson@example.com', 'Sales', 'Sales Executive', '+1-234-567-8903', 65000),
('Sarah Williams', 'sarah.williams@example.com', 'Marketing', 'Marketing Manager', '+1-234-567-8904', 80000),
('Michael Brown', 'michael.brown@example.com', 'Finance', 'Finance Analyst', '+1-234-567-8905', 70000),
('Emily Davis', 'emily.davis@example.com', 'IT', 'Junior Developer', '+1-234-567-8906', 55000),
('David Wilson', 'david.wilson@example.com', 'Operations', 'Operations Manager', '+1-234-567-8907', 72000),
('Lisa Anderson', 'lisa.anderson@example.com', 'IT', 'DevOps Engineer', '+1-234-567-8908', 85000),
('James Martinez', 'james.martinez@example.com', 'Sales', 'Sales Manager', '+1-234-567-8909', 78000),
('Jennifer Taylor', 'jennifer.taylor@example.com', 'Marketing', 'Content Strategist', '+1-234-567-8910', 68000)
ON DUPLICATE KEY UPDATE 
    updated_at = NOW();

-- Display all employees
SELECT 'Sample data inserted successfully!' AS status;
SELECT * FROM employees ORDER BY created_at DESC;

-- Display employee count by department
SELECT 
    department,
    COUNT(*) as employee_count,
    AVG(salary) as avg_salary
FROM employees
GROUP BY department
ORDER BY employee_count DESC;
