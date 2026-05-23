CREATE DATABASE IF NOT EXISTS cams_db;
USE cams_db;

CREATE TABLE IF NOT EXISTS roles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(30) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS user_roles (
  user_id BIGINT NOT NULL,
  role_id BIGINT NOT NULL,
  PRIMARY KEY (user_id, role_id),
  CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT fk_user_roles_role FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE IF NOT EXISTS assets (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  asset_name VARCHAR(255) NOT NULL,
  asset_type VARCHAR(255) NOT NULL,
  brand VARCHAR(255),
  serial_number VARCHAR(255) NOT NULL UNIQUE,
  purchase_date DATE,
  warranty_expiry DATE,
  status ENUM('AVAILABLE','ASSIGNED','MAINTENANCE') NOT NULL,
  assigned_employee_id BIGINT,
  CONSTRAINT fk_assets_employee FOREIGN KEY (assigned_employee_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS asset_requests (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  employee_id BIGINT NOT NULL,
  asset_type VARCHAR(255) NOT NULL,
  reason VARCHAR(500),
  status ENUM('PENDING','APPROVED','REJECTED','RETURNED') NOT NULL,
  requested_at DATETIME NOT NULL,
  CONSTRAINT fk_requests_employee FOREIGN KEY (employee_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS assignments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  asset_id BIGINT NOT NULL,
  employee_id BIGINT NOT NULL,
  assigned_date DATE NOT NULL,
  returned_date DATE,
  CONSTRAINT fk_assignments_asset FOREIGN KEY (asset_id) REFERENCES assets(id),
  CONSTRAINT fk_assignments_employee FOREIGN KEY (employee_id) REFERENCES users(id)
);
