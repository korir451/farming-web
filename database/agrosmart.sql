-- AgroSmart Farm Management System (agrosmart)
-- Run on MySQL 8+

CREATE DATABASE IF NOT EXISTS agrosmart;
USE agrosmart;

-- Users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL
);

-- Crops
CREATE TABLE IF NOT EXISTS crops (
  id INT AUTO_INCREMENT PRIMARY KEY,
  crop_name VARCHAR(100) NOT NULL,
  planting_date DATE,
  harvest_date DATE,
  status VARCHAR(50) DEFAULT 'active'
);

-- Livestock
CREATE TABLE IF NOT EXISTS livestock (
  id INT AUTO_INCREMENT PRIMARY KEY,
  animal_type VARCHAR(100) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  vaccination_status VARCHAR(100) DEFAULT 'unknown'
);

-- Expenses
CREATE TABLE IF NOT EXISTS expenses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(100) NOT NULL,
  amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  expense_date DATE DEFAULT (CURRENT_DATE)
);

-- Sales (used by dashboard summary)
CREATE TABLE IF NOT EXISTS sales (
  id INT AUTO_INCREMENT PRIMARY KEY,
  product_name VARCHAR(120) NOT NULL,
  quantity INT NOT NULL DEFAULT 0,
  amount DECIMAL(12,2) NOT NULL DEFAULT 0,
  sale_date DATE DEFAULT (CURRENT_DATE)
);

-- Workers (placeholder for future CRUD)
CREATE TABLE IF NOT EXISTS workers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(50),
  role VARCHAR(50) DEFAULT 'worker'
);

-- Worker attendance (placeholder)
CREATE TABLE IF NOT EXISTS worker_attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  worker_id INT NOT NULL,
  work_date DATE NOT NULL,
  present TINYINT(1) NOT NULL DEFAULT 1,
  notes VARCHAR(255),
  FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE
);

-- Worker payments (placeholder)
CREATE TABLE IF NOT EXISTS worker_payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  worker_id INT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  payment_date DATE DEFAULT (CURRENT_DATE),
  method VARCHAR(50),
  FOREIGN KEY (worker_id) REFERENCES workers(id) ON DELETE CASCADE
);

-- Farm activities (placeholder)
CREATE TABLE IF NOT EXISTS farm_activities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  activity_type VARCHAR(80),
  activity_date DATE DEFAULT (CURRENT_DATE),
  description VARCHAR(255)
);

