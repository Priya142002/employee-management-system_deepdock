-- Create Employee Management System Database Schema
-- This script initializes the database with the employees table

-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

-- Create employees table
CREATE TABLE IF NOT EXISTS employees (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL COMMENT 'Employee full name',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT 'Employee email address (unique)',
    department VARCHAR(255) NOT NULL COMMENT 'Employee department',
    position VARCHAR(255) COMMENT 'Employee job position',
    phone VARCHAR(20) COMMENT 'Employee contact number',
    salary DECIMAL(10, 2) COMMENT 'Employee annual salary',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Record creation timestamp',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Record last update timestamp',
    
    INDEX idx_department (department),
    INDEX idx_email (email),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
COMMENT='Stores employee information for the EMS system';

-- Insert sample data (optional - for testing)
INSERT INTO employees (name, email, department, position, phone, salary) VALUES
('John Doe', 'john.doe@example.com', 'IT', 'Senior Developer', '+1-234-567-8901', 95000),
('Jane Smith', 'jane.smith@example.com', 'HR', 'HR Manager', '+1-234-567-8902', 75000),
('Robert Johnson', 'robert.johnson@example.com', 'Sales', 'Sales Executive', '+1-234-567-8903', 65000),
('Sarah Williams', 'sarah.williams@example.com', 'Marketing', 'Marketing Manager', '+1-234-567-8904', 80000),
('Michael Brown', 'michael.brown@example.com', 'Finance', 'Finance Analyst', '+1-234-567-8905', 70000),
('Emily Davis', 'emily.davis@example.com', 'IT', 'Junior Developer', '+1-234-567-8906', 55000),
('David Wilson', 'david.wilson@example.com', 'Operations', 'Operations Manager', '+1-234-567-8907', 72000),
('Lisa Anderson', 'lisa.anderson@example.com', 'IT', 'DevOps Engineer', '+1-234-567-8908', 85000)
ON DUPLICATE KEY UPDATE 
    department = VALUES(department),
    position = VALUES(position),
    phone = VALUES(phone),
    salary = VALUES(salary);

-- Display table structure
SELECT 'Employees table created successfully!' AS status;
DESCRIBE employees;
